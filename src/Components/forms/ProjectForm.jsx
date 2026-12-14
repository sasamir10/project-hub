import { formData } from "../../data/formData";
import BudgetForm from "./BudgetForm";
import CategoryForm from "./CategoryForm";
import InputForm from "./InputForm";
import ProjectFormActions from "./ProjectFormActions";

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

                    <ProjectFormActions />
                </form>
            </div>
        </aside>
    );
}
