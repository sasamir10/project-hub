import Footer from "./Components/layout/Footer";
import Header from "./Components/layout/Header";

export default function App() {
    return (
        <div className="bg-[#09090b] text-zinc-100 min-h-screen antialiased flex flex-col selection:bg-zinc-100 selection:text-zinc-900">
            <Header />

            <Footer />
        </div>
    );
}

App;
