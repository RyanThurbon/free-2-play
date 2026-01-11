import { GamesList } from "@/components/games-list";
import { gamesListFiltersSchema } from "@/server/types";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
    validateSearch: gamesListFiltersSchema,
    component: HomePage,
});

function HomePage() {
    return <GamesList />;
}
