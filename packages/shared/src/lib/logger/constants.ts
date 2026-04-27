import pino from "pino";

export const LOGGER_REDACT_OPTIONS = {
    paths: [
        'password',
        'data.password',
        'req.body.password',
        '*.password',
        'refreshToken',
        'accessToken',
    ],
    censor: '***',
} as const satisfies pino.redactOptions;