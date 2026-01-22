"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, Target } from "lucide-react";

const LearningRoadmap = () => {
  const [expandedQuarter, setExpandedQuarter] = useState<string | null>("Q1");

  const roadmap = [
    {
      quarter: "Q1 2026",
      title: "Advanced CI/CD & Infrastructure as Code",
      items: [
        "Terraform/CloudFormation: Infrastructure provisioning and versioning",
        "Helm Charts: Kubernetes package management and templating",
        "Advanced GitHub Actions: Environments, approval workflows, deployment tracking",
        "Secrets Management: HashiCorp Vault, AWS Secrets Manager",
      ],
    },
    {
      quarter: "Q2 2026",
      title: "Container Orchestration & Platform Engineering",
      items: [
        "Kubernetes Core: Deployments, StatefulSets, DaemonSets, Jobs",
        "Service Mesh (Istio basics): Traffic management, security policies, observability",
        "ConfigMaps and Secrets: Configuration management at scale",
        "Persistent Volumes: Storage orchestration, backup strategies",
      ],
    },
    {
      quarter: "Q3 2026",
      title: "Observability & SRE Fundamentals",
      items: [
        "Prometheus: Metrics collection and alerting",
        "Grafana: Visualization and dashboarding",
        "ELK Stack: Centralized logging at enterprise scale",
        "Distributed Tracing: Jaeger/Zipkin implementation",
        "SLO/SLI Framework: Reliability metrics and error budgets",
      ],
    },
    {
      quarter: "Q4 2026",
      title: "Cloud Architecture & AWS Specialization",
      items: [
        "AWS Solutions Architect Associate: Core services and best practices",
        "Auto Scaling: EC2, RDS, DynamoDB, Lambda",
        "Disaster Recovery: Multi-region, backup strategies, RTO/RPO",
        "Cost Optimization: Reserved instances, spot instances, cost allocation",
        "AWS DevOps Engineer Professional: Advanced pipeline and infrastructure patterns",
      ],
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <section id="roadmap" className="py-20 px-6 max-w-7xl mx-auto w-full">
      <div className="flex items-center gap-4 mb-12">
        <h2 className="text-3xl font-bold text-white">
          <span className="text-accent font-mono text-xl mr-2">04.</span>
          Learning Roadmap 2026
        </h2>
        <div className="h-[1px] flex-grow bg-accent/20" />
      </div>

      <div className="space-y-4">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {roadmap.map((quarter, index) => (
            <motion.div key={index} variants={itemVariants}>
              <button
                onClick={() =>
                  setExpandedQuarter(
                    expandedQuarter === quarter.quarter ? null : quarter.quarter
                  )
                }
                className="w-full text-left p-4 border border-accent/20 rounded hover:border-accent/50 transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-accent flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      {quarter.quarter}
                    </h3>
                    <p className="text-muted text-sm mt-1">{quarter.title}</p>
                  </div>
                  <ChevronRight
                    className={`w-5 h-5 text-accent transition-transform ${
                      expandedQuarter === quarter.quarter ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </button>

              {expandedQuarter === quarter.quarter && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-2 space-y-2 ml-4"
                >
                  {quarter.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-3 p-2 text-muted text-sm border-l border-accent/30 pl-4"
                    >
                      <span className="text-accent font-bold">•</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="mt-8 p-6 bg-accent/5 rounded border border-accent/10">
        <p className="text-muted text-sm">
          <span className="text-accent font-bold">Certification Goals:</span> AWS
          Solutions Architect → AWS DevOps Engineer
        </p>
      </div>
    </section>
  );
};

export default LearningRoadmap;
