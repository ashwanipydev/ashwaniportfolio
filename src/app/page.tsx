import Hero from "@/components/Hero";
import SkillsMatrix from "@/components/SkillsMatrix";
import ProjectShowcase from "@/components/ProjectShowcase";
import LearningRoadmap from "@/components/LearningRoadmap";
import DevOpsPhilosophy from "@/components/DevOpsPhilosophy";
import TechStack from "@/components/TechStack";

export default function Home() {
  return (
    <main className="flex flex-col">
      <Hero />

      {/* About Section */}
      <section id="about" className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-3xl font-bold text-white">
            <span className="text-accent font-mono text-xl mr-2">01.</span>
            About Me
          </h2>
          <div className="h-[1px] flex-grow bg-accent/20" />
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-6 text-muted text-lg">
            <p>
              I am a <span className="text-accent">DevOps Engineer</span> with a strong foundation in backend engineering.
              My journey began with building robust microservices, which naturally evolved
              into a passion for the infrastructure that powers them.
            </p>
            <p>
              I specialize in <span className="text-accent">automation</span>,
              <span className="text-accent">cloud-native architectures</span>, and
              <span className="text-accent">continuous delivery</span>. My goal is to create
              systems that are not just scalable, but also resilient and observable.
            </p>
            <p>
              Currently, I&apos;m focused on mastering <span className="text-secondary font-bold">Kubernetes</span> and
              <span className="text-secondary font-bold">IaC</span> tools like Terraform to further enhance my
              infrastructure automation capabilities.
            </p>
          </div>
          <div className="relative group mx-auto md:mx-0 max-w-[300px] w-full">
            <div className="absolute inset-0 border-2 border-accent rounded translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-all" />
            <div className="aspect-square bg-accent/20 rounded overflow-hidden flex items-center justify-center border border-accent/30 backdrop-blur-sm">
              <div className="text-accent/50 text-center p-6">
                <img src="../../assets/ashwani.png" alt="Ashwani Pandey" className="w-full h-full object-cover" />
                <p className="text-xs italic mt-2">Ashwani Pandey</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-accent/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold text-white">
              <span className="text-accent font-mono text-xl mr-2">02.</span>
              Technical Skills
            </h2>
            <div className="h-[1px] flex-grow bg-accent/20" />
          </div>

          <SkillsMatrix />
        </div>
      </section>

      {/* Projects Section */}
      <ProjectShowcase />

      {/* Tech Stack Section */}
      <TechStack />

      {/* Learning Roadmap Section */}
      <LearningRoadmap />

      {/* DevOps Philosophy Section */}
      <DevOpsPhilosophy />

      {/* CTA Footer Section */}
      <section id="contact" className="py-32 px-6 text-center max-w-4xl mx-auto">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Let&apos;s build something together.</h2>
          <p className="text-muted text-lg mb-10 max-w-2xl mx-auto">
            I&apos;m currently looking for new opportunities and infrastructure challenges.
            Whether you have a question or just want to say hi, my inbox is always open!
          </p>
          <a
            href="mailto:pydev.ashwani@gmail.com"
            className="px-10 py-4 border border-accent text-accent font-bold rounded hover:bg-accent/10 transition-all inline-block text-lg"
          >
            Say Hello
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 text-center border-t border-accent/10">
        <p className="text-muted text-sm font-mono">
          Designed & Built by Ashwani Pandey
        </p>
      </footer>
    </main>
  );
}
