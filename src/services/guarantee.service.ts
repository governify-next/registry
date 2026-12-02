import { Types } from 'mongoose';
import { IGuarantee } from '../models/guarantee.model.js';
import * as guaranteeRepository from '../repositories/guarantee.repository.js';
import * as guaranteeTemplateService from '../services/guaranteeTemplate.service.js';

export const resolveGuaranteeById = async (guaranteeId: Types.ObjectId) => {
    return await guaranteeRepository.resolveGuaranteeById(guaranteeId);
};

export const getGuaranteesWithTemplatesByAgreementTemplateId = async (
    agreementTemplateId: Types.ObjectId,
) => {
    const guarantees =
        await guaranteeRepository.getGuaranteesByAgreementTemplateId(agreementTemplateId);

    return await Promise.all(
        guarantees.map(async (guarantee) => {
            const guaranteeTemplate = await guaranteeTemplateService.findGuaranteeTemplateById(
                guarantee.guaranteeTemplateId,
            );
            return { guarantee, guaranteeTemplate: guaranteeTemplate! };
        }),
    );
};

export const createGuarantees = async (configs: Partial<IGuarantee>[]) => {
    return await guaranteeRepository.createGuarantees(configs);
};

export const getGuaranteesByAgreementTemplateId = async (agreementTemplateId: Types.ObjectId) => {
    return await guaranteeRepository.getGuaranteesByAgreementTemplateId(agreementTemplateId);
};

export const deleteGuaranteesByTemplateId = async (agreementTemplateId: Types.ObjectId) => {
    return await guaranteeRepository.deleteGuaranteesByTemplateId(agreementTemplateId);
};

export const isGuaranteeTemplateInUse = async (guaranteeTemplateId: Types.ObjectId) => {
    return await guaranteeRepository.existsGuaranteeByGuaranteeTemplateId(guaranteeTemplateId);
};

export const getGuaranteeByTemplateIds = async (
    agreementTemplateId: Types.ObjectId,
    guaranteeTemplateId: Types.ObjectId,
) => {
    return await guaranteeRepository.getGuaranteeByTemplateIds(
        agreementTemplateId,
        guaranteeTemplateId,
    );
};
