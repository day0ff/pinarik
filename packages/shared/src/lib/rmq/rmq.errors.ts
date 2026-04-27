/**
 * Base class for all worker (RMQ) errors.
 *
 * These errors control how a message should be handled by the consumer:
 * - retry (nack / DLQ)
 * - reject (drop message)
 * - acknowledge silently (ignore)
 *
 */
export class BaseWorkerError extends Error {
    constructor(public readonly message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

/**
 * Temporary error (RETRY).
 *
 * Indicates that the operation failed due to a transient issue,
 * and retrying later may succeed.
 *
 * Typical cases:
 * - Database unavailable
 * - Network timeout
 * - External service failure
 *
 * Expected behavior:
 * - Message is NOT acknowledged
 * - Sent to retry mechanism (e.g. DLQ / delayed queue)
 */
export class TemporaryWorkerError extends BaseWorkerError {
    constructor(message = 'Temporary worker error: retry later') {
        super(message);
    }
}

/**
 * Fatal error (REJECT).
 *
 * Indicates that the message is invalid and will NEVER succeed,
 * even if retried.
 *
 * Typical cases:
 * - Invalid payload structure
 * - Missing required fields
 * - Corrupted message
 *
 * Expected behavior:
 * - Message is rejected immediately
 * - NOT retried
 */
export class FatalWorkerError extends BaseWorkerError {
    constructor(message = 'Fatal worker error: invalid message') {
        super(message);
    }
}

/**
 * Silent error (ACK).
 *
 * Indicates that the message is valid, but processing is not required
 * or should be safely ignored.
 *
 * Typical cases:
 * - Entity already exists
 * - Entity already deleted
 * - Business rule prevents action (e.g. "user not eligible")
 *
 * Expected behavior:
 * - Message is acknowledged (ACK)
 * - No retry
 * - No failure propagation
 */
export class SilentWorkerError extends BaseWorkerError {
    constructor(message = 'Silent worker error: no action required') {
        super(message);
    }
}

/**
 * Unauthorized error.
 *
 * Indicates that the message does not contain valid authentication context.
 *
 * This usually means:
 * - Missing `user` field in RmqMessage
 * - Broken or malformed message
 *
 * This is considered a FATAL error because:
 * - The message is invalid
 * - Retrying will not fix it
 *
 * Expected behavior:
 * - Message is rejected (no retry)
 */
export class UnauthorizedError extends FatalWorkerError {
    constructor(message = 'Unauthorized: no user context') {
        super(message);
    }
}

/**
 * Forbidden error.
 *
 * Indicates that the message is valid, but the user does not have
 * sufficient access rights to perform the action.
 *
 * This is considered a SILENT error because:
 * - The message is correct
 * - Retrying will not change access rights
 * - It is a normal business scenario
 *
 * Typical cases:
 * - Missing required role
 * - Missing required access rights
 * - Fails @AllowSelf ownership check
 *
 * Expected behavior:
 * - Message is acknowledged (ACK)
 * - No retry
 * - No error escalation
 */
export class ForbiddenError extends SilentWorkerError {
    constructor(message = 'Forbidden: insufficient access rights') {
        super(message);
    }
}