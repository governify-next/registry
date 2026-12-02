import { Types } from 'mongoose';
import { IAgreementVersionSignatureInput } from '../types/agreementVersion.types.js';
import {
    findGuaranteeTemplateById,
    getGuaranteeTemplateByName,
} from './guaranteeTemplate.service.js';
import { getGuaranteeByTemplateIds, resolveGuaranteeById } from './guarantee.service.js';
import * as signatureRepository from '../repositories/signature.repository.js';
import { IAgreementVersion } from '../models/agreementCollection.model.js';
import { resolveAgreementTemplateById } from './agreementTemplate.service.js';
import { NotFoundError, ValidationError } from '../utils/customErrors.js';

export const createSignaturesByVersion = async (
    signatures: IAgreementVersionSignatureInput[],
    templateId: Types.ObjectId,
) => {
    const resolvedSignatures = await Promise.all(
        signatures.map(async (sig) => {
            // Get the guarantee template id from the name
            const guaranteeTemplate = await getGuaranteeTemplateByName(sig.guaranteeName);
            if (!guaranteeTemplate) {
                throw new NotFoundError(`GuaranteeTemplate '${sig.guaranteeName}' not found`);
            }

            // Get the guarantee from the guarantee template and the agreement template
            const guarantee = await getGuaranteeByTemplateIds(templateId, guaranteeTemplate._id);
            if (!guarantee) {
                throw new ValidationError(
                    `GuaranteeTemplate '${sig.guaranteeName}' is not configured in the selected AgreementTemplate`,
                    { guaranteeName: sig.guaranteeName },
                );
            }

            return { signature: sig, guarantee };
        }),
    );

    return await Promise.all(
        resolvedSignatures.map(({ signature, guarantee }) =>
            signatureRepository.createSignature(
                guarantee._id,
                signature.metrics,
                signature.visualizationConfig,
            ),
        ),
    );
};

export const getSignaturesByIds = async (signatureIds: Types.ObjectId[]) => {
    return await signatureRepository.getSignaturesByIds(signatureIds);
};

export const assembleBySignature = async (
    agreementVersion: IAgreementVersion,
    requestedSignatureIds?: string[],
) => {
    const agreementSignatureIds = agreementVersion.contract.signaturesId;
    let signatureIds = agreementSignatureIds;

    if (requestedSignatureIds !== undefined) {
        const availableSignatureIds = new Set(
            agreementSignatureIds.map((signatureId) => signatureId.toString().toLowerCase()),
        );
        const unknownSignatureIds = requestedSignatureIds.filter(
            (signatureId) => !availableSignatureIds.has(signatureId.toLowerCase()),
        );

        if (unknownSignatureIds.length > 0) {
            throw new ValidationError(
                'Some signatureIds do not belong to the selected agreement version',
                { unknownSignatureIds },
            );
        }

        const requestedSignatureIdSet = new Set(
            requestedSignatureIds.map((signatureId) => signatureId.toLowerCase()),
        );
        signatureIds = agreementSignatureIds.filter((signatureId) =>
            requestedSignatureIdSet.has(signatureId.toString().toLowerCase()),
        );
    }

    const unorderedSignatures = await getSignaturesByIds(signatureIds);
    const signaturesById = new Map(
        unorderedSignatures.map((signature) => [signature._id.toString(), signature]),
    );
    const signatures = signatureIds
        .map((signatureId) => signaturesById.get(signatureId.toString()))
        .filter((signature) => signature !== undefined);

    const assembledSignatures = await Promise.all(
        signatures.map(async (sig) => {
            const guarantee = await resolveGuaranteeById(sig.guaranteeId);
            const guaranteeTemplate = await findGuaranteeTemplateById(
                guarantee!.guaranteeTemplateId,
            );
            const mergedMetrics = guaranteeTemplate!.metrics.map((templateMetric) => {
                const signatureMetric = sig.metrics.find(
                    (sm) => sm.metricName === templateMetric.metricName,
                );
                return {
                    metricName: templateMetric.metricName,
                    info: templateMetric.info,
                    metricConfig: {
                        event: {
                            eventId: templateMetric.metricConfig.event.eventId,
                            fetcherConfigs:
                                signatureMetric?.fetcherConfigs ??
                                templateMetric.metricConfig.event.fetcherConfigs,
                            processConfig: signatureMetric?.processConfig ?? {},
                        },
                        aggregation: templateMetric.metricConfig.aggregation,
                    },
                };
            });

            return {
                signatureId: sig._id,
                visualizationConfig: sig.visualizationConfig,
                guarantee: {
                    name: guaranteeTemplate!.name,
                    info: guaranteeTemplate!.info,
                    numericExpression: guaranteeTemplate!.numericExpression,
                    comparator: guarantee!.comparator,
                    threshold: guarantee!.threshold,
                    window: guarantee!.window,
                    evolutiveWindow: guarantee!.evolutiveWindow,
                    metrics: mergedMetrics,
                },
            };
        }),
    );

    const agreementTemplate = await resolveAgreementTemplateById(
        agreementVersion.contract.agreementTemplateId,
    );

    return {
        versionNumber: agreementVersion.versionNumber,
        contract: {
            agreementTemplateId: agreementTemplate!._id,
            agreementTemplateName: agreementTemplate!.name,
            validity: agreementVersion.contract.validity,
            signatures: assembledSignatures,
        },
    };
};

export const deleteSignaturesByIds = async (signatureIds: Types.ObjectId[]) => {
    return await signatureRepository.deleteSignaturesByIds(signatureIds);
};
