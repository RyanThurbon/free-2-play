import { getGamesListQueryOptions } from "@/queries/get-games-list-query";
import { gamesListFiltersSchema } from "@/server/types";
import { useSuspenseQuery } from "@tanstack/react-query";
import { useSearch } from "@tanstack/react-router";

export function useGamesList() {
    const searchParams = useSearch({
        from: "/",
    });

    const parsed = gamesListFiltersSchema.safeParse(searchParams);

    const queryOptions = parsed.success
        ? getGamesListQueryOptions(parsed.data)
        : getGamesListQueryOptions();

    const { data: gamesListQuery } = useSuspenseQuery(queryOptions);

    if (!gamesListQuery.success) {
        console.error("[GAMES_LIST_QUERY]:", gamesListQuery.error);

        return {
            error: gamesListQuery.error,
        };
    }

    return {
        data: gamesListQuery.data,
    };
}
