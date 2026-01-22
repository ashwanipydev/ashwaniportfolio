"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Terminal, Database, Server } from "lucide-react";

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    const stats = [
        { label: "Experience", value: "3+", icon: <Terminal className="w-4 h-4" /> },
        { label: "Projects", value: "12+", icon: <Database className="w-4 h-4" /> },
        { label: "Reliability", value: "99.9%", icon: <Server className="w-4 h-4" /> },
    ];

    return (
        <section className="min-h-screen flex flex-col justify-center pt-20 px-6 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -z-10 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl opacity-50" />
            <div className="absolute bottom-0 left-0 -z-10 w-[300px] h-[300px] bg-secondary/5 rounded-full blur-3xl opacity-30" />

            <div className="max-w-7xl mx-auto w-full">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-8"
                >
                    {/* Greeting */}
                    <motion.div variants={itemVariants} className="flex items-center gap-2">
                        <span className="h-[1px] w-12 bg-accent/50" />
                        <span className="text-secondary font-mono text-sm tracking-widest uppercase">
                            DevOps & Infrastructure Automation
                        </span>
                    </motion.div>

                    {/* Main Title */}
                    <motion.div variants={itemVariants} className="space-y-2">
                        <h2 className="text-muted text-lg md:text-xl font-medium">Hello, I&apos;m</h2>
                        <h1 className="text-5xl md:text-8xl font-bold tracking-tight text-white">
                            Ashwani Pandey<span className="text-accent">.</span>
                        </h1>
                        <h3 className="text-3xl md:text-6xl font-bold text-muted leading-tight max-w-4xl">
                            I build reliable, scalable systems through automation.
                        </h3>
                    </motion.div>

                    {/* Tagline */}
                    <motion.p
                        variants={itemVariants}
                        className="text-muted text-lg md:text-xl max-w-2xl leading-relaxed"
                    >
                        Specializing in cloud infrastructure, CI/CD pipelines, and infrastructure as code.
                        I bridge the gap between code and production with a focus on reliability and security.
                    </motion.p>

                    {/* CTAs */}
                    <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
                        <button className="px-8 py-4 bg-accent text-primary font-bold rounded hover:bg-accent/80 transition-all flex items-center gap-2 group">
                            View My Work
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button className="px-8 py-4 border border-accent text-accent font-bold rounded hover:bg-accent/10 transition-all flex items-center gap-2">
                            Download CV
                            <Download className="w-4 h-4" />
                        </button>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        variants={itemVariants}
                        className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-12 max-w-3xl"
                    >
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="p-6 bg-accent/5 border border-accent/10 rounded-xl hover:border-accent/30 transition-all group"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2 bg-accent/10 rounded-lg text-accent group-hover:scale-110 transition-transform">
                                        {stat.icon}
                                    </div>
                                    <span className="text-white text-3xl font-bold">{stat.value}</span>
                                </div>
                                <p className="text-muted text-sm font-medium tracking-wide uppercase">
                                    {stat.label}
                                </p>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
