import { PendingGridFallback } from "@/components/fallbacks/pending-grid-fallback";
import { GamesListSection } from "@/components/games-list-section";
import { SectionHeading } from "@/components/shared/section-heading.tsx";
import dayjs from "dayjs";
import { Suspense } from "react";

export function GamesList() {
    return (
        <section id="games-list">
            <div className="flex flex-col gap-y-6">
                <SectionHeading
                    heading={`The best free games for PC and browser in ${dayjs().year()}!`}
                />
                <Suspense fallback={<PendingGridFallback />}>
                    <GamesListSection />
                </Suspense>
            </div>
        </section>
    );
}
