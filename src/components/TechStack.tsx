"use client";

import React from "react";
import { motion } from "framer-motion";

const TechStack = () => {
  const categories = [
    {
      title: "OS & Compute",
      tools: [
        "Linux (Ubuntu, CentOS)",
        "systemd",
        "Process management",
      ],
    },
    {
      title: "Containerization",
      tools: [
        "Docker",
        "Docker Compose",
        "Image optimization",
        "Registry",
      ],
    },
    {
      title: "Orchestration",
      tools: [
        "Docker Compose",
        "Kubernetes (foundational)",
        "Helm (learning)",
      ],
    },
    {
      title: "CI/CD",
      tools: [
        "GitHub Actions",
        "Git",
        "Semantic versioning",
        "GitOps concepts",
      ],
    },
    {
      title: "Infrastructure",
      tools: [
        "AWS (EC2, Security Groups, IAM, RDS, S3)",
        "IaC concepts",
        "CloudFormation",
      ],
    },
    {
      title: "Web & Reverse Proxy",
      tools: [
        "Nginx (routing, SSL termination, load balancing)",
      ],
    },
    {
      title: "Monitoring & Logs",
      tools: [
        "Health checks",
        "journalctl",
        "Structured logging",
        "Log analysis",
      ],
    },
    {
      title: "Secrets & Security",
      tools: [
        "Environment variables",
        "SSL/TLS",
        "JWT",
        "Encryption basics",
      ],
    },
    {
      title: "Backend",
      tools: [
        "Java 17",
        "Spring Boot",
        "Spring Security",
        "REST APIs",
      ],
    },
    {
      title: "Databases",
      tools: [
        "PostgreSQL (ACID, replication)",
        "MongoDB (NoSQL)",
        "Redis (caching)",
      ],
    },
    {
      title: "SCM",
      tools: [
        "Git",
        "GitHub",
        "PR workflows",
        "Branching strategies",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="tech-stack" className="py-20 px-6 max-w-7xl mx-auto w-full bg-accent/5">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white">
          <span className="text-accent font-mono text-xl mr-2">06.</span>
          Tech Stack
        </h2>
        <div className="h-[1px] flex-grow bg-accent/20" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {categories.map((category, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-6 bg-background border border-accent/20 rounded hover:border-accent/50 transition-all"
          >
            <h3 className="font-bold text-accent mb-4">{category.title}</h3>
            <ul className="space-y-2">
              {category.tools.map((tool, idx) => (
                <li key={idx} className="text-muted text-sm flex items-start gap-2">
                  <span className="text-accent mt-1">•</span>
                  <span>{tool}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default TechStack;
