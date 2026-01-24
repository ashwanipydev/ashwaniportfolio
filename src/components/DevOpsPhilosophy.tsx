"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  RefreshCw,
  Eye,
  Shield,
  TrendingUp,
  DollarSign,
} from "lucide-react";

const DevOpsPhilosophy = () => {
  const principles = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Predictable",
      description: "Same result every time",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Automated",
      description: "Minimal manual intervention",
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: "Observable",
      description: "Visibility into every layer",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Secure",
      description: "Defense in depth, secrets never exposed",
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Scalable",
      description: "Horizontal growth without technical debt",
    },
    {
      icon: <DollarSign className="w-6 h-6" />,
      title: "Cost-Efficient",
      description: "Pay for what you use, optimize waste",
    },
  ];

  const mindset = [
    {
      title: "Shift-left",
      description:
        "Automate everything from code commit to production",
    },
    {
      title: "Infrastructure as Code (IaC)",
      description:
        "Reproducible, version-controlled deployments",
    },
    {
      title: "Observability",
      description:
        "Metrics → Logs → Traces → Actionable insights",
    },
    {
      title: "Reliability",
      description:
        "Redundancy, health checks, graceful degradation",
    },
    {
      title: "Security",
      description:
        "Defense in depth, secrets management, least privilege",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="philosophy" className="py-20 px-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white">
          <span className="text-accent font-mono text-xl mr-2">05.</span>
          DevOps Philosophy
        </h2>
        <div className="h-[1px] flex-grow bg-accent/20" />
      </div>

      {/* Core Quote */}
      <div className="mb-12 p-8 bg-accent/5 border-l-4 border-accent rounded">
        <p className="text-lg text-muted italic font-light">
          &quot;DevOps is not a role, it&apos;s a mindset.&quot;
        </p>
        <p className="text-accent font-mono text-sm mt-4">
          Infrastructure should be predictable, automated, observable, secure,
          scalable, and cost-efficient.
        </p>
      </div>

      {/* Core Philosophy */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid md:grid-cols-3 gap-6 mb-12"
      >
        {principles.map((principle, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="p-6 border border-accent/20 rounded hover:border-accent/50 transition-all group"
          >
            <div className="text-accent mb-4 group-hover:scale-110 transition-transform">
              {principle.icon}
            </div>
            <h3 className="text-lg font-bold text-white mb-2">
              {principle.title}
            </h3>
            <p className="text-muted text-sm">{principle.description}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Core Philosophy Section */}
      <div className="mb-12">
        <h3 className="text-2xl font-bold text-white mb-6">
          Core Philosophy: Shift-Left
        </h3>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {mindset.map((item, index) => (
            <motion.div key={index} variants={itemVariants}>
              <div className="flex gap-4">
                <div className="text-accent font-bold text-lg">✓</div>
                <div>
                  <h4 className="font-bold text-white mb-1">{item.title}</h4>
                  <p className="text-muted text-sm">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Pipeline Principle */}
      <div className="p-6 bg-accent/5 rounded border border-accent/20">
        <h3 className="font-bold text-white mb-4">Pipeline Principle</h3>
        <div className="flex items-center gap-3 flex-wrap text-muted text-sm font-mono">
          <span className="bg-accent/20 px-3 py-1 rounded">Git (Single Source)</span>
          <span className="text-accent">→</span>
          <span className="bg-accent/20 px-3 py-1 rounded">Automated Build</span>
          <span className="text-accent">→</span>
          <span className="bg-accent/20 px-3 py-1 rounded">Immutable Artifacts</span>
          <span className="text-accent">→</span>
          <span className="bg-accent/20 px-3 py-1 rounded">Orchestrated Deploy</span>
        </div>
      </div>
    </section>
  );
};

export default DevOpsPhilosophy;
