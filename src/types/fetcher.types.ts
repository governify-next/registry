import { IInfo } from './info.types.js';

export interface ConsolidationFetch {
    fetcherId: string;
    fetcherConfig: Record<string, unknown>;
    consolidationDates: Date[];
}

export interface IFetcherDefinition {
    id: string;
    info: IInfo;
    fetcherConfigSchema: Record<string, unknown>;
}
