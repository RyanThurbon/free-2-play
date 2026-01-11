import { env } from "@/env.ts";
import { betterFetch } from "@/lib/better-fetch.ts";
import { FreeToGameAPIError } from "@/server/errors";
import { GameListing, gamesListFiltersSchema } from "@/server/types.ts";
import { toTaggedError } from "@/server/utils";
import { createServerFn } from "@tanstack/react-start";

const BASE_ENDPOINT = env.FREE_TO_GAME_API_ENDPOINT;

export const getGamesList = createServerFn({ method: "GET" })
    .inputValidator(gamesListFiltersSchema)
    .handler(async ({ data }) => {
        const searchParams = new URLSearchParams();

        if (data?.category) {
            searchParams.append("category", data.category.toLowerCase());
        }

        if (data?.platform) {
            searchParams.append("platform", data.platform.toLowerCase());
        }

        if (data?.["sort-by"]) {
            searchParams.append("sort-by", data["sort-by"].toLowerCase());
        }

        const filters = searchParams.toString() ? `?${searchParams.toString()}` : "";

        const { data: gamesList, error } = await betterFetch<GameListing[]>(
            `${BASE_ENDPOINT}/games${filters}`,
        );

        if (error) {
            if (error.status === 404) {
                return {
                    success: true,
                    data: [],
                };
            }

            return {
                success: false,
                error: toTaggedError(
                    new FreeToGameAPIError("Unable to retrieve games list", error),
                ),
            };
        }

        if (!Array.isArray(gamesList)) {
            return { success: true, data: [] };
        }

        return {
            success: true,
            data: gamesList,
        };
    });
