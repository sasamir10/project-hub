export default function CategoryForm() {
    const categories = [
        "Web Development",
        "Mobile App",
        "UI/UX Design",
        "Cloud / DevOps",
        "AI & Machine Learning",
        "Branding & Growth",
    ];

    return (
        <div>
            <label
                htmlFor="category"
                className="block text-xs font-medium text-zinc-300 mb-1"
            >
                Category
                <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
                <select
                    defaultValue=""
                    className="w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all appearance-none cursor-pointer"
                    required
                >
                    <option value="" disabled selected>
                        Select category...
                    </option>
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400">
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
                            d="M19 9l-7 7-7-7"
                        ></path>
                    </svg>
                </div>
            </div>
            <p
                className={`hidden text-[11px] text-rose-400 mt-1 items-center gap-1`}
            >
                <svg
                    className="w-3.5 h-3.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                </svg>
                <span>Please select a category.</span>
            </p>
        </div>
    );
}
