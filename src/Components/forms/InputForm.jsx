export default function InputForm({ data }) {
    return (
        <div>
            <label
                htmlFor={data.id}
                className="block text-xs font-medium text-zinc-300 mb-1"
            >
                {data.title}
                <span className="text-rose-400">*</span>
            </label>
            <input
                type={data.type}
                placeholder={data.placeholder}
                className={`w-full px-3 py-2 sm:py-2.5 text-xs bg-zinc-950 border border-zinc-800 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-zinc-500 focus:ring-1 focus:ring-zinc-400/20 transition-all ${data.isMono ? "font-mono-code" : ""}`}
                required
            />
            <p
                className={`text-[11px] text-rose-400 mt-1 items-center gap-1 ${data.id ? "hidden" : "flex"}`}
            >
                <svg
                    className="w-3.5 h-3.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                </svg>
                <span>{data.alert}</span>
            </p>
        </div>
    );
}
