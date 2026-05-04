import { EventEmitter } from 'events';
import { NodeSDK } from '@opentelemetry/sdk-node';
import { OTLPTraceExporter } from '@opentelemetry/exporter-trace-otlp-http';
import {
    BatchSpanProcessor,
    SimpleSpanProcessor,
    ConsoleSpanExporter,
} from '@opentelemetry/sdk-trace-base';
import { getNodeAutoInstrumentations } from '@opentelemetry/auto-instrumentations-node';
import { resourceFromAttributes } from '@opentelemetry/resources';

let sdk: NodeSDK | null = null;

export const initTelemetry = async (serviceName: string) => {
    if (sdk || process.env.TELEMETRY_ENABLED !== 'true') return;

    EventEmitter.defaultMaxListeners = 30;

    const isEndpoint = process.env.TELEMETRY_TYPE === 'ENDPOINT';

    const spanProcessor = isEndpoint
        ? new BatchSpanProcessor(
            new OTLPTraceExporter({
                url:
                    process.env.TELEMETRY_ENDPOINT ||
                    'http://otel-collector:4318/v1/traces',
            }),
        )
        : new SimpleSpanProcessor(new ConsoleSpanExporter());

    sdk = new NodeSDK({
        resource: resourceFromAttributes({
            'service.name': serviceName,
            'service.version': process.env.npm_package_version || 'unknown',
            'deployment.environment': process.env.NODE_ENV || 'development',
        }),
        spanProcessor,
        instrumentations: [
            getNodeAutoInstrumentations({
                '@opentelemetry/instrumentation-http': { enabled: true },
                '@opentelemetry/instrumentation-express': { enabled: true },
                '@opentelemetry/instrumentation-amqplib': { enabled: true },
            }),
        ],
    });

    await sdk.start();

    const shutdown = async () => {
        await sdk?.shutdown();
    };

    process.on('SIGTERM', shutdown);

    console.log(`[Telemetry] initialized for ${serviceName}`);
};