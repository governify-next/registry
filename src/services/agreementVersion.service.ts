import { Types } from 'mongoose';
import { IAgreementCollection, IAgreementVersion } from '../models/agreementCollection.model.js';
import * as agreementVersionRepository from '../repositories/agreementVersion.repository.js';
import { IAgreementVersionPayload } from '../types/agreementVersion.types.js';
import { getCleanAgreementCollectionByScope } from './agreementCollection.service.js';
import {
    copyAgreementTemplateToOrganization,
    deleteAgreementTemplateByOrganization,
    resolveAgreementTemplateForOrganization,
} from './agreementTemplate.service.js';
import * as scopeManagerIntegration from '../integrations/scope-manager.integration.js';
import * as stateService from './state.service.js';
import {
    assembleBySignature,
    createSignaturesByVersion,
    deleteSignaturesByIds,
} from './signature.service.js';
import { NotFoundError, ValidationError } from '../utils/customErrors.js';

const getAuditableAgreementVersion = (
    agreementCollection: Pick<IAgreementCollection, 'agreementVersions' | 'auditableVersionNumber'>,
) =>
    agreementCollection.auditableVersionNumber === null
        ? undefined
        : agreementCollection.agreementVersions.find(
              (version) => version.versionNumber === agreementCollection.auditableVersionNumber,
          );

const getPreviousVersionEarlyTermination = (
    validity: IAgreementVersionPayload['contract']['validity'],
    currentDate: Date = new Date(),
): Date | null => {
    const startDate = new Date(validity.initial);
    const endDate = new Date(validity.end);

    if (currentDate >= endDate) return null;
    return currentDate < startDate ? startDate : currentDate;
};

export const resolveAgreementVersionSelector = (
    agreementCollection: Pick<IAgreementCollection, 'agreementVersions' | 'auditableVersionNumber'>,
    agreementVersion: string,
): IAgreementVersion => {
    if (agreementVersion === 'auditableVersion') {
        if (agreementCollection.auditableVersionNumber === null) {
            throw new NotFoundError('No auditable version in this collection');
        }

        const auditableVersion = agreementCollection.agreementVersions.find(
            (agreementVersion) =>
                agreementVersion.versionNumber === agreementCollection.auditableVersionNumber,
        );
        if (!auditableVersion) {
            throw new NotFoundError('Auditable version not found in this collection');
        }
        return auditableVersion;
    }

    if (!/^[1-9]\d*$/.test(agreementVersion)) {
        throw new ValidationError(
            'agreementVersion must be "auditableVersion" or a one-based positive integer',
        );
    }

    const agreementVersionNumber = Number(agreementVersion);
    if (!Number.isSafeInteger(agreementVersionNumber)) {
        throw new ValidationError('agreementVersion number exceeds the supported integer range');
    }

    const agreementVersionIndex = agreementVersionNumber - 1;
    const selectedAgreementVersion = agreementCollection.agreementVersions[agreementVersionIndex];
    if (!selectedAgreementVersion) {
        throw new NotFoundError(
            `Agreement version ${agreementVersionNumber} not found in this collection`,
        );
    }
    return selectedAgreementVersion;
};

export const getAgreementVersionBySelector = async (
    orgName: string,
    scopeId: string,
    agColId: string,
    agreementVersion: string,
    expand: boolean,
    signatureIds?: string[],
) => {
    const agreementCollection = await getCleanAgreementCollectionByScope(orgName, scopeId, agColId);
    const selectedAgreementVersion = resolveAgreementVersionSelector(
        agreementCollection!,
        agreementVersion,
    );

    if (!expand) return selectedAgreementVersion;
    return await assembleBySignature(selectedAgreementVersion, signatureIds);
};

export const createAgreementVersionByCollection = async (
    orgName: string,
    scopeId: string,
    agColId: string,
    data: IAgreementVersionPayload,
) => {
    // TODO: validate in middleware that cannot pass a signaturesId or versionNumber. EarlyTermination could also be removed for the post

    const { signatures, ...versionData } = data;

    // 1. Get the agreement collection
    const agreementCollection = await getCleanAgreementCollectionByScope(orgName, scopeId, agColId);

    // 1.1 Get the previous version and its early termination if it exists
    const previousAgreementVersion = getAuditableAgreementVersion(agreementCollection!);
    const previousVersionEarlyTermination =
        previousAgreementVersion && !previousAgreementVersion.contract.validity.earlyTermination
            ? getPreviousVersionEarlyTermination(previousAgreementVersion.contract.validity)
            : null;

    // 2. Get the new version number, the highest one plus one, or 1 if there are no versions
    const versionNumbers = agreementCollection!.agreementVersions.map((v) => v.versionNumber);
    const newVersionNumber = Math.max(0, ...versionNumbers) + 1;

    // 3. Resolve the agreement template, copying it into the organization if it belongs to another one
    const organization = await scopeManagerIntegration.getOrganizationByName(orgName);
    const resolvedTemplate = await resolveAgreementTemplateForOrganization(
        organization!._id,
        new Types.ObjectId(versionData.contract.agreementTemplateId),
    );
    const isFromOtherOrganization = !resolvedTemplate!.orgId.equals(organization!._id);
    const agreementTemplate = isFromOtherOrganization
        ? await copyAgreementTemplateToOrganization(organization!._id, resolvedTemplate!)
        : resolvedTemplate!;

    let createdVersion: IAgreementVersion | undefined;
    try {
        // 4. Create the signatures
        const newSignatures = await createSignaturesByVersion(signatures, agreementTemplate._id);
        const signaturesId = newSignatures.map((signature) => signature._id);

        // 5. Build and create the agreementVersion
        const agreementVersion = {
            versionNumber: newVersionNumber,
            contract: {
                agreementTemplateId: agreementTemplate._id,
                validity: versionData.contract.validity,
                signaturesId,
            },
        };

        const updatedCollection = await agreementVersionRepository.createAgreementVersion(
            agreementCollection!._id,
            agreementVersion,
        );

        createdVersion = updatedCollection!.agreementVersions.find(
            (version) => version.versionNumber === newVersionNumber,
        );
    } catch (err) {
        // 5.1 Remove the copied agreement template so a failed creation leaves no trace
        if (isFromOtherOrganization)
            await deleteAgreementTemplateByOrganization(organization!._id, agreementTemplate.name);
        throw err;
    }

    // 6. If there was a previous version, modify its earlyTermination date
    if (previousAgreementVersion && previousVersionEarlyTermination) {
        await agreementVersionRepository.updateAgreementVersionEarlyTermination(
            agreementCollection!._id,
            previousAgreementVersion.versionNumber,
            previousVersionEarlyTermination,
        );
    }

    return createdVersion;
};

export const getAgreementVersionsByCollection = async (
    orgName: string,
    scopeId: string,
    agColId: string,
    expand: boolean,
) => {
    const agreementCollection = await getCleanAgreementCollectionByScope(orgName, scopeId, agColId);

    if (!expand) return agreementCollection!.agreementVersions;

    return await assembleAgreementVersions(agreementCollection!.agreementVersions);
};

export const deleteAgreementVersionBySelector = async (
    orgName: string,
    scopeId: string,
    agColId: string,
    agreementVersion: string,
) => {
    const agreementCollection = await getCleanAgreementCollectionByScope(orgName, scopeId, agColId);
    const selectedAgreementVersion = resolveAgreementVersionSelector(
        agreementCollection!,
        agreementVersion,
    );
    const signatureIds = selectedAgreementVersion.contract.signaturesId;

    await deleteSignaturesByIds(signatureIds);

    const isAuditable =
        agreementCollection!.auditableVersionNumber === selectedAgreementVersion.versionNumber;

    return await agreementVersionRepository.deleteAgreementVersionByCollection(
        agreementCollection!._id,
        selectedAgreementVersion.versionNumber,
        isAuditable,
    );
};

export const terminateActiveVersion = async (
    orgName: string,
    scopeId: string,
    agColId: string,
    earlyTermination: string,
) => {
    const agreementCollection = await getCleanAgreementCollectionByScope(orgName, scopeId, agColId);

    const version = agreementCollection!.agreementVersions.find(
        (v) => v.versionNumber === agreementCollection!.auditableVersionNumber,
    );

    await Promise.all([
        stateService.createConsolidationStateTasksForAgreementVersion(
            orgName,
            scopeId,
            agColId,
            'auditableVersion',
            false,
        ),
        stateService.createEvolutiveStateTasksForAgreementVersion(
            orgName,
            scopeId,
            agColId,
            'auditableVersion',
            false,
        ),
    ]);

    return await agreementVersionRepository.terminateActiveVersion(
        agreementCollection!._id,
        version!.versionNumber,
        new Date(earlyTermination),
    );
};

export const assembleAgreementVersions = async (agreementVersions: IAgreementVersion[]) => {
    return await Promise.all(agreementVersions.map((v) => assembleBySignature(v)));
};
