import { getGamesList } from "@/server/functions/get-games-list";
import { GameListFilters } from "@/server/types.ts";
import { queryOptions } from "@tanstack/react-query";

export const getGamesListQueryOptions = (filters?: GameListFilters) => {
    return queryOptions({
        queryKey: ["games-list", filters],
        queryFn: () => getGamesList({ data: filters }),
    });
};
