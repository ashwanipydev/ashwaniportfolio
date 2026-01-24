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
              Hi! I&apos;m Ashwani, a <span className="text-accent">DevOps Engineer</span> passionate about building reliable infrastructure
              and streamlining deployment pipelines. With a background in backend development, I understand both sides of the
              infrastructure challenge and love solving complex problems at scale.
            </p>
            <p>
              I&apos;m driven by the intersection of <span className="text-accent">automation</span>, <span className="text-accent">reliability</span>, and
              <span className="text-accent">observability</span>. Whether it&apos;s orchestrating containers, managing infrastructure as code,
              or designing CI/CD workflows, I enjoy creating systems that empower teams to ship faster and with confidence.
            </p>
            <p>
              When I&apos;m not building infrastructure, you can find me exploring new DevOps practices, contributing to open source,
              or sharing knowledge with the community. Let&apos;s connect if you&apos;re interested in discussing anything related to cloud,
              containers, or infrastructure automation!
            </p>
          </div>
          <div className="relative group mx-auto md:mx-0 max-w-[300px] w-full">
            <div className="absolute inset-0 border-2 border-accent rounded translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-all" />
            <div className="aspect-square bg-accent/20 rounded overflow-hidden flex items-center justify-center border border-accent/30 backdrop-blur-sm">
              <img src="/ashwani.png" alt="Ashwani Pandey" className="w-full h-full object-cover" />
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
