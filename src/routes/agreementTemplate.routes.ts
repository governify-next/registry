import { Router } from 'express';
import * as agreementTemplateController from '../controllers/agreementTemplate.controller.js';
import {
    existingAgreementTemplate,
    validateCreateAgreementTemplate,
    validateGetAgreementTemplate,
    validateGetAgreementTemplates,
    validateUpdateAgreementTemplate,
} from '../middlewares/agreementTemplate.validator.js';
import { existingOrganization } from '../middlewares/organization.validator.js';
import {
    checkServiceAuthentication,
    checkUserAuthentication,
} from '../middlewares/authenticator.validator.js';
import { anyOf } from '../middlewares/anyof.validator.js';

export const agreementTemplateRoutes = Router();

agreementTemplateRoutes.get(
    '/organizations/:orgName/agreementTemplates',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    existingOrganization,
    validateGetAgreementTemplates,
    agreementTemplateController.getAgreementTemplatesByOrganization,
);

agreementTemplateRoutes.get(
    '/organizations/:orgId/agreementTemplates/:agreementTemplateId',
    anyOf(checkUserAuthentication, checkServiceAuthentication),
    validateGetAgreementTemplate,
    agreementTemplateController.getAgreementTemplateById,
);

agreementTemplateRoutes.post(
    '/organizations/:orgName/agreementTemplates',
    checkServiceAuthentication,
    validateCreateAgreementTemplate,
    agreementTemplateController.createAgreementTemplateByOrganization,
);

agreementTemplateRoutes.put(
    '/organizations/:orgName/agreementTemplates/:agreementTemplateName',
    checkServiceAuthentication,
    validateUpdateAgreementTemplate,
    agreementTemplateController.updateAgreementTemplateByOrganization,
);

agreementTemplateRoutes.delete(
    '/organizations/:orgName/agreementTemplates/:agreementTemplateName',
    checkServiceAuthentication,
    existingAgreementTemplate((req) => req.params.agreementTemplateName),
    agreementTemplateController.deleteAgreementTemplateByOrganization,
);

agreementTemplateRoutes.get(
    '/agreementTemplates/public',
    checkServiceAuthentication,
    agreementTemplateController.getPublicAgreementTemplates,
);
