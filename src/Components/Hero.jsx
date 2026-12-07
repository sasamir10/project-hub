import { heroCardData } from "../data/heroCardData";
import HeroCard from "./HeroCard";

export default function Hero() {
    return (
        <section
            aria-labelledby="summary-heading"
            className="space-y-3 sm:space-y-4"
        >
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                        Project Summary
                    </h2>
                    <p className="text-xs text-zinc-400">
                        Live operational overview across active clients,
                        deliveries & budget.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {heroCardData.map((items) => (
                    <HeroCard key={items.id} item={items} />
                ))}
            </div>
        </section>
    );
}
