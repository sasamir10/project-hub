export default function ProjectFormActions() {
    return (
        <>
            <div className="pt-3 flex items-center gap-2.5">
                <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 sm:py-2.5 text-xs font-semibold rounded-xl bg-white hover:bg-zinc-200 text-zinc-950 shadow-sm active:scale-98 transition-all cursor-pointer"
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
                            stroke-width="2.5"
                            d="M12 4v16m8-8H4"
                        ></path>
                    </svg>
                    <span>Add Project</span>
                </button>

                <button
                    type="button"
                    onClick="clearForm()"
                    className="px-3.5 py-2 sm:py-2.5 text-xs font-medium rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all cursor-pointer"
                >
                    Clear
                </button>
            </div>

            <button
                type="button"
                onClick="cancelEditMode()"
                className="hidden w-full text-center text-xs text-zinc-400 hover:text-zinc-200 py-1 transition-colors"
            >
                Cancel Edit Mode
            </button>
        </>
    );
}
