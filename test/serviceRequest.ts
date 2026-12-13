import type { Express } from 'express';
import jwt from 'jsonwebtoken';
import request from 'supertest';
import { bootEnv } from '../src/config/bootConfig.js';

export const serviceRequest = (app: Express) => {
    const token = jwt.sign(
        { type: 'service', service: 'registry-test', serviceName: 'Registry Test' },
        bootEnv.JWT_SECRET,
        {
            subject: 'registry-test',
            issuer: bootEnv.JWT_ISSUER,
            audience: bootEnv.JWT_AUDIENCE,
            expiresIn: '5m',
        },
    );

    return request.agent(app).auth(token, { type: 'bearer' });
};
