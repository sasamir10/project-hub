import { formData } from "../../data/formData";
import BudgetForm from "./BudgetForm";
import CategoryForm from "./CategoryForm";
import InputForm from "./InputForm";

export default function ProjectForm() {
    return (
        <aside className="lg:col-span-4 w-full lg:sticky lg:top-20">
            <div className="bg-[#121215] border border-zinc-800 rounded-2xl p-5 sm:p-6 shadow-xl">
                {/* Form Header */}
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800/80 mb-5">
                    <div>
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                            <h3 className="text-sm sm:text-base font-bold text-white uppercase tracking-tight">
                                Create Project
                            </h3>
                        </div>
                        <p className="text-xs text-zinc-400 mt-0.5">
                            Enter details to add a new project
                        </p>
                    </div>

                    <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-300 border border-zinc-700">
                        New Entry
                    </span>
                </div>

                {/* Form Fields */}
                <form
                    onsubmit="handleFormSubmit(event)"
                    className="space-y-3.5 sm:space-y-4"
                >
                    <input type="hidden" value="" />

                    {formData.map((data) => (
                        <InputForm key={data.id} data={data} />
                    ))}

                    <CategoryForm />
                    <BudgetForm />

                    {/* this two button can be 1 component */}
                    {/* Buttons */}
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

                    {/* Cancel Edit Mode Button */}
                    <button
                        type="button"
                        onClick="cancelEditMode()"
                        className="hidden w-full text-center text-xs text-zinc-400 hover:text-zinc-200 py-1 transition-colors"
                    >
                        Cancel Edit Mode
                    </button>
                </form>
            </div>
        </aside>
    );
}
