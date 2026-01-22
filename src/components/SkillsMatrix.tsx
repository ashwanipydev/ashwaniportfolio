"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, Box, GitBranch, Cloud, Search, Cpu } from "lucide-react";

const SkillsMatrix = () => {
    const [activeTab, setActiveTab] = useState(0);

    const skillCategories = [
        {
            title: "Linux & SysAdmin",
            icon: <Terminal className="w-5 h-5" />,
            skills: [
                { name: "Ubuntu/CentOS", level: 90 },
                { name: "Bash Scripting", level: 85 },
                { name: "Process Mgmt", level: 80 },
                { name: "Network Config", level: 75 },
            ],
        },
        {
            title: "Containers & Orchestration",
            icon: <Box className="w-5 h-5" />,
            skills: [
                { name: "Docker", level: 95 },
                { name: "Docker Compose", level: 90 },
                { name: "Kubernetes (Foundational)", level: 60 },
                { name: "Registry Management", level: 80 },
            ],
        },
        {
            title: "CI/CD & Automation",
            icon: <GitBranch className="w-5 h-5" />,
            skills: [
                { name: "GitHub Actions", level: 90 },
                { name: "Pipeline Design", level: 85 },
                { name: "Git Workflow", level: 95 },
                { name: "Systemd Automation", level: 80 },
            ],
        },
        {
            title: "Cloud & Infrastructure",
            icon: <Cloud className="w-5 h-5" />,
            skills: [
                { name: "AWS (EC2, S3, RDS)", level: 75 },
                { name: "CloudFront/Route53", level: 70 },
                { name: "Nginx Configuration", level: 90 },
                { name: "Security Groups/VPC", level: 65 },
            ],
        },
        {
            title: "Observability",
            icon: <Search className="w-5 h-5" />,
            skills: [
                { name: "Logging (ELK)", level: 70 },
                { name: "Metrics (Prometheus)", level: 65 },
                { name: "Alerting", level: 75 },
                { name: "Tracing Concepts", level: 60 },
            ],
        },
        {
            title: "Backend Engineering",
            icon: <Cpu className="w-5 h-5" />,
            skills: [
                { name: "Java 17 / Spring Boot", level: 85 },
                { name: "JWT Auth", level: 90 },
                { name: "PostgreSQL/MongoDB", level: 80 },
                { name: "Microservices", level: 85 },
            ],
        },
    ];

    return (
        <div className="grid md:grid-cols-4 gap-8">
            {/* Tabs */}
            <div className="flex md:flex-col overflow-x-auto md:overflow-visible pb-4 md:pb-0 gap-2">
                {skillCategories.map((category, index) => (
                    <button
                        key={category.title}
                        onClick={() => setActiveTab(index)}
                        className={`flex items-center gap-3 px-6 py-4 text-sm font-mono whitespace-nowrap border-l-2 transition-all ${activeTab === index
                                ? "border-accent bg-accent/5 text-accent"
                                : "border-accent/10 text-muted hover:bg-accent/5 hover:text-accent/70"
                            }`}
                    >
                        {category.icon}
                        {category.title}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="md:col-span-3 min-h-[400px]">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-8"
                >
                    <div className="grid sm:grid-cols-2 gap-8">
                        {skillCategories[activeTab].skills.map((skill) => (
                            <div key={skill.name} className="space-y-3">
                                <div className="flex justify-between items-end">
                                    <span className="text-white font-medium">{skill.name}</span>
                                    <span className="text-accent font-mono text-xs">{skill.level}%</span>
                                </div>
                                <div className="h-1.5 w-full bg-accent/10 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${skill.level}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="h-full bg-accent"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-8 border border-accent/10 rounded-xl bg-accent/5 mt-8">
                        <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                            <Terminal className="w-4 h-4 text-accent" />
                            Detailed Expertise
                        </h4>
                        <ul className="grid sm:grid-cols-2 gap-4 text-muted text-sm">
                            <li className="flex items-start gap-2">
                                <span className="text-accent mt-1">▹</span>
                                Proficient in {skillCategories[activeTab].title.toLowerCase()} environments.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-accent mt-1">▹</span>
                                Experience with complex {skillCategories[activeTab].skills[0].name} setups.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-accent mt-1">▹</span>
                                Focused on automation and scalability.
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-accent mt-1">▹</span>
                                Applying best practices for production reliability.
                            </li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SkillsMatrix;
