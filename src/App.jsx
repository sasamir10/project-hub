import ProjectForm from "./Components/forms/ProjectForm";
import Hero from "./Components/Hero";
import Footer from "./Components/layout/Footer";
import Header from "./Components/layout/Header";

export default function App() {
    return (
        <div className="bg-[#09090b] text-zinc-100 min-h-screen antialiased flex flex-col selection:bg-zinc-100 selection:text-zinc-900">
            <Header />

            <main class="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
                <Hero />

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                    <ProjectForm />
                </div>
            </main>

            <Footer />
        </div>
    );
}

App;
