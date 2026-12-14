export default function BudgetForm() {
    return (
        <div>
            <label
                htmlFor="budget"
                className="block text-xs font-medium text-zinc-300 mb-1"
            >
                Unit Budget ($ USD)
                <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-zinc-500 font-mono-code text-xs">
                    $
                </span>
                <input
                    type="number"
                    step="any"
                    placeholder="5000"
                    className="w-full pl-7 pr-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all font-mono-code"
                    required
                />
            </div>
            <p className="hidden text-[11px] text-rose-400 mt-1 items-center gap-1">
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
                <span>Budget must be a positive number.</span>
            </p>
        </div>
    );
}
