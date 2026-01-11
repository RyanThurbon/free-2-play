import { Button } from "@/components/ui/button.tsx";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import { GAME_GENRES } from "@/lib/constants";
import { Link, useNavigate, useSearch } from "@tanstack/react-router";
import { ChevronDownIcon, Gamepad2Icon } from "lucide-react";

export function Navbar() {
    const navigate = useNavigate();
    const currentSearch = useSearch({ from: "/" });

    return (
        <section id="navbar">
            <header className="flex items-center justify-between py-4 border-b border-primary">
                <Link to="/" className="flex items-center gap-x-2">
                    <Gamepad2Icon className="size-6 text-primary" />
                    <h1 className="lexend-bold text-lg uppercase">free2play</h1>
                </Link>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="flex items-center gap-x-2">
                            Browse Genres
                            <ChevronDownIcon className="size-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[150px]">
                        {GAME_GENRES.map((item, index) => (
                            <DropdownMenuItem
                                key={index}
                                className="capitalize"
                                onClick={async (e) => {
                                    e.preventDefault();
                                    await navigate({
                                        to: "/",
                                        search: {
                                            ...currentSearch,
                                            category: item.toLowerCase(),
                                        },
                                    });
                                }}
                            >
                                {item}
                            </DropdownMenuItem>
                        ))}
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onClick={async (e) => {
                                e.preventDefault();
                                await navigate({
                                    to: "/",
                                });
                            }}
                        >
                            All Games
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </header>
        </section>
    );
}
