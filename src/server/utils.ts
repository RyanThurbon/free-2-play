import { Free2PlayError } from "@/server/errors";

export function toTaggedError(error: Free2PlayError) {
    return { _tag: error._tag, message: error.message };
}
