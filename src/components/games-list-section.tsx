import { GameListDisplayCard } from "@/components/games-list-display-card";
import { GamesListFilter } from "@/components/games-list-filter";
import { GameListGridLayout } from "@/components/layouts/games-list-grid-layout";
import { ClearFiltersButton } from "@/components/shared/clear-filters-button";
import { useGamesList } from "@/hooks/use-games-list";

export function GamesListSection() {
    const { data: gamesList, error } = useGamesList();

    if (error) {
        return <p>{error.message}</p>;
    }

    if (gamesList.length === 0) {
        return <p>No results found.</p>;
    }

    return (
        <div className="flex flex-col gap-y-4">
            <div className="flex items-center justify-between">
                <GamesListFilter />
                <ClearFiltersButton />
            </div>

            <GameListGridLayout>
                {gamesList.map((game) => (
                    <GameListDisplayCard gameListing={game} key={game.id} />
                ))}
            </GameListGridLayout>
        </div>
    );
}
