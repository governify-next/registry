import { Types } from 'mongoose';
import * as agreementTemplateRepository from '../repositories/agreementTemplate.repository.js';
import * as guaranteeTemplateService from '../services/guaranteeTemplate.service.js';
import * as guaranteeService from '../services/guarantee.service.js';
import * as fetcherIntegration from '../integrations/fetcher.integration.js';
import * as computerIntegration from '../integrations/computer.integration.js';
import { toGuarantee, toGuaranteeWithConfigs } from '../mappers/guarantee.mapper.js';
import { IAgreementTemplate } from '../models/agreementTemplate.model.js';
import {
    IAgreementTemplateGuaranteeInput,
    IAgreementTemplatePayload,
} from '../types/agreementTemplate.types.js';

const assembleTemplateWithGuarantees = async (agreementTemplate: IAgreementTemplate) => {
    const guaranteesWithTemplates =
        await guaranteeService.getGuaranteesWithTemplatesByAgreementTemplateId(
            agreementTemplate._id,
        );

    return {
        ...agreementTemplate.toObject(),
        guarantees: guaranteesWithTemplates.map(({ guarantee, guaranteeTemplate }) =>
            toGuarantee(guarantee, guaranteeTemplate),
        ),
    };
};

const assembleTemplateWithGuaranteesAndConfigs = async (agreementTemplate: IAgreementTemplate) => {
    const guaranteesWithTemplates =
        await guaranteeService.getGuaranteesWithTemplatesByAgreementTemplateId(
            agreementTemplate._id,
        );

    const metricEvents = guaranteesWithTemplates.flatMap(({ guaranteeTemplate }) =>
        guaranteeTemplate.metrics.map((metric) => metric.metricConfig.event),
    );
    const eventIds = [...new Set(metricEvents.map((metricEvent) => metricEvent.eventId))];
    const fetcherIds = [
        ...new Set(
            metricEvents.flatMap((metricEvent) =>
                metricEvent.fetcherConfigs.map((fetcherConfig) => fetcherConfig.fetcherId),
            ),
        ),
    ];
    const [events, fetchers] = await Promise.all([
        Promise.all(eventIds.map((eventId) => computerIntegration.getEventById(eventId))),
        Promise.all(fetcherIds.map((fetcherId) => fetcherIntegration.getFetcherById(fetcherId))),
    ]);
    const eventsById = new Map(events.map((event) => [event.id, event]));
    const fetchersById = new Map(fetchers.map((fetcher) => [fetcher.id, fetcher]));

    return {
        ...agreementTemplate.toObject(),
        guarantees: guaranteesWithTemplates.map(({ guarantee, guaranteeTemplate }) =>
            toGuaranteeWithConfigs(guarantee, guaranteeTemplate, eventsById, fetchersById),
        ),
    };
};

export const createAgreementTemplateByOrganization = async (
    orgId: Types.ObjectId,
    data: IAgreementTemplatePayload,
) => {
    // 1. Extract each part of the payload
    const { guarantees, ...agreementData } = data;

    // 2. Create the agreement template
    const newTemplate = await agreementTemplateRepository.createAgreementTemplate(
        orgId,
        agreementData,
    );

    // 3. Create the associated guarantees
    await buildAndSaveGuarantees(newTemplate._id, guarantees);

    return await assembleTemplateWithGuarantees(newTemplate);
};

export const buildAndSaveGuarantees = async (
    templateId: Types.ObjectId,
    guarantees: IAgreementTemplateGuaranteeInput[],
) => {
    const guaranteeTemplatesNames = guarantees.map((g) => g.guaranteeTemplateName);
    const guaranteeTemplatesFromDb =
        await guaranteeTemplateService.findGuaranteeTemplatesByName(guaranteeTemplatesNames);

    const configToSave = guarantees.map((g, position) => {
        const dbGuaranteeTemplate = guaranteeTemplatesFromDb.find(
            (dbTemplate) => dbTemplate.name === g.guaranteeTemplateName,
        );

        return {
            agreementTemplateId: templateId,
            guaranteeTemplateId: dbGuaranteeTemplate!._id,
            position,
            comparator: g.comparator,
            threshold: g.threshold,
            window: {
                ...g.window,
                anchorDate: new Date(g.window.anchorDate),
            },
            evolutiveWindow:
                g.evolutiveWindow === null
                    ? null
                    : {
                          ...g.evolutiveWindow,
                          anchorDate: new Date(g.evolutiveWindow.anchorDate),
                      },
        };
    });

    await guaranteeService.createGuarantees(configToSave);
};

export const getCleanAgreementTemplateByIdAndOrganization = async (
    orgId: Types.ObjectId,
    agreementTemplateId: Types.ObjectId,
) => {
    return await agreementTemplateRepository.getAgreementTemplateByIdAndOrganization(
        orgId,
        agreementTemplateId,
    );
};

export const getAgreementTemplateById = async (
    orgId: Types.ObjectId,
    agreementTemplateId: Types.ObjectId,
    expand = false,
) => {
    const template = await getCleanAgreementTemplateByIdAndOrganization(orgId, agreementTemplateId);

    return expand
        ? await assembleTemplateWithGuaranteesAndConfigs(template!)
        : await assembleTemplateWithGuarantees(template!);
};

export const getCleanAgreementTemplateByOrganization = async (
    orgId: Types.ObjectId,
    agreementTemplateName: string,
) => {
    const template = await agreementTemplateRepository.getAgreementTemplateByOrganization(
        orgId,
        agreementTemplateName,
    );

    return template;
};

const getOrganizationAndNotCopiedPublicAgreementTemplates = async (orgId: Types.ObjectId) => {
    const templates =
        await agreementTemplateRepository.getAgreementTemplatesByOrganizationOrPublic(orgId);
    const organizationTemplateNames = new Set(
        templates
            .filter((template) => template.orgId.equals(orgId))
            .map((template) => template.name),
    );

    return templates.filter(
        (template) => template.orgId.equals(orgId) || !organizationTemplateNames.has(template.name),
    );
};

export const getAgreementTemplatesByOrganization = async (
    orgId: Types.ObjectId,
    includePublicFromOthers = false,
) => {
    const templates = includePublicFromOthers
        ? await getOrganizationAndNotCopiedPublicAgreementTemplates(orgId)
        : await agreementTemplateRepository.getAgreementTemplatesByOrganization(orgId);

    return await Promise.all(templates.map((template) => assembleTemplateWithGuarantees(template)));
};

// TODO: unified both functions with a control attribute
export const getCleanAgreementTemplatesByOrganization = async (orgId: Types.ObjectId) => {
    const templates = await agreementTemplateRepository.getAgreementTemplatesByOrganization(orgId);

    return templates;
};

export const updateAgreementTemplateByOrganization = async (
    orgId: Types.ObjectId,
    agreementTemplateName: string,
    data: IAgreementTemplatePayload,
) => {
    const { guarantees, name, description, displayName, isPublic } = data;

    // 1. Update the agreement template
    const updatedTemplate = await agreementTemplateRepository.updateAgreementTemplate(
        orgId,
        agreementTemplateName,
        { name, description, displayName, isPublic },
    );

    // 2. Make a wipe and replace of the associated guarantees to the agreement template
    await guaranteeService.deleteGuaranteesByTemplateId(updatedTemplate!._id);

    // 3. Create the new associated guarantees
    await buildAndSaveGuarantees(updatedTemplate!._id, guarantees);

    // 4. Return the built response
    return await assembleTemplateWithGuarantees(updatedTemplate!);
};

export const deleteAgreementTemplateByOrganization = async (
    orgId: Types.ObjectId,
    agreementTemplateName: string,
) => {
    // 1. Get the agreement template
    const template = await agreementTemplateRepository.getAgreementTemplateByOrganization(
        orgId,
        agreementTemplateName,
    );
    // 2. Delete the associated guarantees
    await guaranteeService.deleteGuaranteesByTemplateId(template!._id);
    // 3. Delete the agreement template
    return await agreementTemplateRepository.deleteAgreementTemplate(template!._id);
};

export const getPublicAgreementTemplates = async () => {
    const templates = await agreementTemplateRepository.getPublicAgreementTemplates();
    return await Promise.all(templates.map((t) => assembleTemplateWithGuarantees(t)));
};

export const getCleanAgreementTemplateById = async (templateId: Types.ObjectId) => {
    return await agreementTemplateRepository.getAgreementTemplateById(templateId);
};

export const resolveAgreementTemplateForOrganization = async (
    orgId: Types.ObjectId,
    agreementTemplateId: Types.ObjectId,
) => {
    const template =
        await agreementTemplateRepository.getAgreementTemplateById(agreementTemplateId);

    if (!template || template.orgId.equals(orgId)) return template;
    if (!template.isPublic) return null;

    const organizationTemplate =
        await agreementTemplateRepository.getAgreementTemplateByOrganization(orgId, template.name);

    return organizationTemplate ?? template;
};

export const copyAgreementTemplateToOrganization = async (
    orgId: Types.ObjectId,
    agreementTemplate: IAgreementTemplate,
) => {
    const { name, displayName, description } = agreementTemplate;
    const copiedTemplate = await agreementTemplateRepository.createAgreementTemplate(orgId, {
        name,
        displayName,
        description,
        isPublic: false,
    });

    const guarantees = await guaranteeService.getGuaranteesByAgreementTemplateId(
        agreementTemplate._id,
    );
    await guaranteeService.createGuarantees(
        guarantees.map((guarantee) => {
            const {
                guaranteeTemplateId,
                position,
                comparator,
                threshold,
                window,
                evolutiveWindow,
            } = guarantee.toObject();
            return {
                agreementTemplateId: copiedTemplate._id,
                guaranteeTemplateId,
                position,
                comparator,
                threshold,
                window,
                evolutiveWindow,
            };
        }),
    );

    return copiedTemplate;
};
