"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Code, Zap } from "lucide-react";

interface Project {
    title: string;
    description: string;
    tech: string[];
    github?: string;
    external?: string;
    stats?: string;
}

const projects: Project[] = [
    {
        title: "HR & Attendance Mgmt System",
        description: "A microservices-based system designed for high availability and zero-downtime deployments. Integrated centralized logging and automated environment provisioning.",
        tech: ["Docker", "PostgreSQL", "MongoDB", "Redis", "Nginx"],
        github: "https://github.com/ashwanipydev",
        stats: "Zero Downtime Deployed",
    },
    {
        title: "JWT Authentication Service",
        description: "A stateless authentication service built with 12-factor principles. Engineered for horizontal scalability and secure token management in containerized environments.",
        tech: ["Spring Boot", "JWT", "Alpine Docker", "OAuth2"],
        github: "https://github.com/ashwanipydev",
        stats: "Horizontal Auto-scaling",
    },
    {
        title: "Infra Automation Framework",
        description: "Custom automation layer for Linux systems using systemd and Bash. Streamlined deployment processes and implemented automatic self-healing for critical services.",
        tech: ["Bash", "Systemd", "Nginx", "Linux Admin"],
        stats: "99.9% SVR Uptime",
    },
];

const ProjectShowcase = () => {
    return (
        <section id="projects" className="py-20 px-6 max-w-7xl mx-auto w-full">
            <div className="flex items-center gap-4 mb-12">
                <h2 className="text-3xl font-bold text-white">
                    <span className="text-accent font-mono text-xl mr-2">03.</span>
                    Featured Projects
                </h2>
                <div className="h-[1px] flex-grow bg-accent/20" />
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project, index) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="group relative bg-[#112240] rounded-xl p-8 border border-transparent hover:border-accent/30 hover:-translate-y-2 transition-all duration-300"
                    >
                        {/* Project Header Icons */}
                        <div className="flex justify-between items-start mb-6">
                            <div className="text-accent">
                                <Code className="w-10 h-10" />
                            </div>
                            <div className="flex gap-4 text-muted">
                                {project.github && (
                                    <a href={project.github} className="hover:text-accent transition-colors">
                                        <Github className="w-5 h-5" />
                                    </a>
                                )}
                                <a href="#" className="hover:text-accent transition-colors">
                                    <ExternalLink className="w-5 h-5" />
                                </a>
                            </div>
                        </div>

                        {/* Content */}
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors">
                            {project.title}
                        </h3>
                        <p className="text-muted text-sm leading-relaxed mb-6">
                            {project.description}
                        </p>

                        {/* Stats Badge */}
                        <div className="flex items-center gap-2 mb-6">
                            <Zap className="w-3 h-3 text-secondary" />
                            <span className="text-xs font-mono text-secondary uppercase tracking-wider font-bold">
                                {project.stats}
                            </span>
                        </div>

                        {/* Tech Stack */}
                        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-auto pt-4 border-t border-accent/10">
                            {project.tech.map((t) => (
                                <span key={t} className="text-xs font-mono text-muted">
                                    {t}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* View More Button */}
            <div className="flex justify-center mt-16">
                <button className="px-8 py-3 border border-accent text-accent rounded hover:bg-accent/10 transition-all font-mono text-sm">
                    More on GitHub
                </button>
            </div>
        </section>
    );
};

export default ProjectShowcase;
