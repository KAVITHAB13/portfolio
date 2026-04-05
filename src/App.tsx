import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Experience from './components/Experience/Experience';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Academic from './components/Academic/Academic';
import Contact from './components/Contact/Contact';

function App() {
    return (
        <main className="relative w-full overflow-x-hidden bg-background-primary min-h-screen">
            {/* Background aesthetic elements */}
            <div className="bg-grid absolute inset-0 pointer-events-none z-0" aria-hidden="true" />
            <div className="glow-orb glow-orb-1" aria-hidden="true" />
            <div className="glow-orb glow-orb-2" aria-hidden="true" />

            {/* Main Sections */}
            <Navbar />
            <div className="flex flex-col gap-0">
                <Hero />
                <About />
                <Experience />
                <Skills />
                <Projects />
                <Academic />
                <Contact />
            </div>
        </main>
    );
}

export default App;
