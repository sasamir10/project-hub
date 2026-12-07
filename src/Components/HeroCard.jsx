export default function HeroCard({ item }) {
    return (
        <>
            <div
                className={`bg-[#121215] border border-zinc-800/90 ${item.hoverColor} rounded-2xl p-4 sm:p-5 transition-all shadow-sm`}
            >
                <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-400">
                        {item.status}
                    </span>

                    <div
                        className={`p-1.5 sm:p-2 rounded-xl ${item.iconBgColor} ${item.iconColor} border ${item.iconBorderColor}`}
                    >
                        <svg
                            className="w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d={item.iconPath}
                            ></path>
                        </svg>
                    </div>
                </div>
                <div className="mt-2 sm:mt-3 flex items-baseline gap-1.5">
                    <span
                        className={`text-2xl sm:text-3xl font-extrabold ${item.valueColor} tracking-tight font-mono-code`}
                    >
                        {item.value}
                    </span>
                    <span className="text-[11px] text-zinc-500 font-medium">
                        {item.description}
                    </span>
                </div>
            </div>
        </>
    );
}
