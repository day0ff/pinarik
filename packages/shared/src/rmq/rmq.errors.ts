export class BaseWorkerError extends Error {
    constructor(public readonly message: string) {
        super(message);
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

/**
 * 1. Temporary error (Retry)
 * Database error, network timeout. ErrorHandler will send it to DLX for replay.
 */
export class TemporaryWorkerError extends BaseWorkerError {}

/**
 * 2 . Fatal error (Reject)
 * Broken JSON, no required fields. We delete the message immediately.
 */
export class FatalWorkerError extends BaseWorkerError {}

/**
 * 3 . Business Exception (Ack)
 * The message is correct, but processing is not required or impossible.
 * For example: "the user has already been deleted", "the promotion is completed".
 */
export class SilentWorkerError extends BaseWorkerError {}
