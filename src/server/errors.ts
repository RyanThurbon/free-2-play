export class Free2PlayError extends Error {
    readonly _tag: string;

    constructor(
        tag: string,
        message: string,
        readonly cause?: unknown,
    ) {
        super(message, { cause });

        this._tag = tag;
        this.name = tag;

        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class FreeToGameAPIError extends Free2PlayError {
    constructor(message = "An error has occurred while using the Free2Game API", cause?: unknown) {
        super("FreeToGameAPIError", message, cause);
    }
}
