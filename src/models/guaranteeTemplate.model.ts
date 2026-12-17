import mongoose, { Schema, Document } from 'mongoose';
import { IInfo } from '../types/info.types.js';
import { IMetricDefinition } from '../types/metric.types.js';
import { infoSchema } from './shared/info.schema.js';
import { metricDefinitionSchema } from './shared/metric.schema.js';

export interface IGuaranteeTemplate extends Document {
    name: string;
    info: IInfo;
    numericExpression: string;
    comparator: null;
    threshold: null;
    window: null;
    metrics: IMetricDefinition[];
}

const guaranteeTemplateSchema = new Schema<IGuaranteeTemplate>({
    name: { type: String, required: true, unique: true },
    info: { type: infoSchema, required: true },
    numericExpression: { type: String, required: true },
    comparator: { type: Schema.Types.Mixed },
    threshold: { type: Schema.Types.Mixed },
    window: { type: Schema.Types.Mixed },
    metrics: { type: [metricDefinitionSchema], required: true },
});

const GuaranteeTemplate = mongoose.model<IGuaranteeTemplate>(
    'GuaranteeTemplate',
    guaranteeTemplateSchema,
);
export default GuaranteeTemplate;
