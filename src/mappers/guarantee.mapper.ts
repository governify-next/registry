import { IGuarantee } from '../models/guarantee.model.js';
import { IGuaranteeTemplate } from '../models/guaranteeTemplate.model.js';
import { IMetricDefinition } from '../types/metric.types.js';
import { IEventDefinition } from '../types/event.types.js';
import { IFetcherDefinition } from '../types/fetcher.types.js';

const toMetricWithConfigs = (
    metric: IMetricDefinition,
    eventsById: Map<string, IEventDefinition>,
    fetchersById: Map<string, IFetcherDefinition>,
) => {
    const { eventId, fetcherConfigs } = metric.metricConfig.event;
    const event = eventsById.get(eventId)!;
    return {
        metricName: metric.metricName,
        info: metric.info,
        event: {
            eventId,
            info: event.info,
            fetcherConfigs: fetcherConfigs.map(({ fetcherId }) => {
                const fetcher = fetchersById.get(fetcherId)!;
                return {
                    fetcherId,
                    info: fetcher.info,
                    fetcherConfig: fetcher.fetcherConfigSchema,
                };
            }),
            processConfig: event.processConfigSchema,
        },
    };
};

export const toGuarantee = (guarantee: IGuarantee, guaranteeTemplate: IGuaranteeTemplate) => ({
    guaranteeTemplateName: guaranteeTemplate.name,
    comparator: guarantee.comparator,
    threshold: guarantee.threshold,
    window: guarantee.window,
    evolutiveWindow: guarantee.evolutiveWindow,
});

export const toGuaranteeWithConfigs = (
    guarantee: IGuarantee,
    guaranteeTemplate: IGuaranteeTemplate,
    eventsById: Map<string, IEventDefinition>,
    fetchersById: Map<string, IFetcherDefinition>,
) => ({
    ...toGuarantee(guarantee, guaranteeTemplate),
    info: guaranteeTemplate.info,
    numericExpression: guaranteeTemplate.numericExpression,
    metrics: guaranteeTemplate.metrics.map((metric) =>
        toMetricWithConfigs(metric, eventsById, fetchersById),
    ),
});
