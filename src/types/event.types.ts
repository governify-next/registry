import { IInfo } from './info.types.js';

export interface IEventDefinition {
    id: string;
    info: IInfo;
    processConfigSchema: Record<string, unknown>;
}
