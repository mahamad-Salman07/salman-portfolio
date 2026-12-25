
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080d19] text-white">
      <Navbar />
      <Hero />

      <section id="about" className="min-h-[350px] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold gradient-text">
            About Me
          </h2>
          <p className="mt-5 text-slate-400">
            Coming soon.
          </p>
        </div>
      </section>

      <section id="skills" className="min-h-[300px] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold gradient-text">Skills</h2>
        </div>
      </section>

      <section id="projects" className="min-h-[300px] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold gradient-text">Projects</h2>
        </div>
      </section>

      <section id="experience" className="min-h-[300px] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold gradient-text">Experience</h2>
        </div>
      </section>

      <section id="contact" className="min-h-[300px] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="text-4xl font-bold gradient-text">Contact</h2>
        </div>
      </section>

      <Footer />
    </main>
  );
}
