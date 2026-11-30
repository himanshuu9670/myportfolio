"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { soundManager } from "@/utils/audio";
import { Database, Code2, Server, Sparkles, BarChart3, CheckCircle2 } from "lucide-react";

const SkillsOrbit = dynamic(() => import("@/components/3d/SkillsOrbit"), {
  ssr: false,
});

interface SkillCategory {
  id: string;
  title: string;
  icon: typeof Sparkles;
  skills: { name: string; tag: string }[];
}

const categories: SkillCategory[] = [
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: Sparkles,
    skills: [
      { name: "Scikit-learn", tag: "Classification, Regression & Model Pipelines" },
      { name: "XGBoost", tag: "Gradient Boosted Trees & Tabular Prediction" },
      { name: "LangChain", tag: "LLM Workflows, Prompt Engineering & Chains" },
      { name: "RAG Architectures", tag: "Vector Retrieval & Knowledge Integration" },
      { name: "Feature Engineering", tag: "Preprocessing, Scaling, Encoding & Cross-Validation" },
    ],
  },
  {
    id: "analytics",
    title: "Data Analytics & Mining",
    icon: BarChart3,
    skills: [
      { name: "PM4Py", tag: "Process Mining, DFG Maps & Conformance Checking" },
      { name: "Pandas & NumPy", tag: "Vectorized Transformations & Statistical Aggregations" },
      { name: "Plotly & Matplotlib", tag: "Interactive Dashboards & Analytical Visualizations" },
      { name: "Exploratory Data Analysis", tag: "Hypothesis Testing, Distribution & Outlier Detection" },
      { name: "Bottleneck Modeling", tag: "Cycle Time Benchmarking & Capacity Recovery" },
    ],
  },
  {
    id: "languages",
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Python", tag: "Data Analysis, ML Modeling & Fast Service Layer" },
      { name: "SQL", tag: "Complex Queries, Joins, Aggregations & Schema Design" },
      { name: "Java", tag: "Core JVM, Enterprise Architectures & Data Structures" },
      { name: "C++", tag: "Algorithms, Memory Concepts & Problem Solving" },
      { name: "JavaScript", tag: "Dynamic Interfaces & Web Client Integration" },
    ],
  },
  {
    id: "database",
    title: "Data Systems & Databases",
    icon: Database,
    skills: [
      { name: "MySQL", tag: "Relational Schemas, Indexing & Query Optimization" },
      { name: "SQLite", tag: "Lightweight Embedded Database & Testing Engine" },
      { name: "MongoDB", tag: "Document Datastores & Unstructured Data" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Systems",
    icon: Server,
    skills: [
      { name: "FastAPI & Flask", tag: "High-Performance Python APIs & Model Serving" },
      { name: "Spring Boot", tag: "Production REST Microservices & Enterprise Logic" },
      { name: "Spring Data JPA", tag: "Object-Relational Mapping & Database Persistence" },
      { name: "REST API Architecture", tag: "Contract Design, Serialization & Clean Endpoints" },
    ],
  },
  {
    id: "tools",
    title: "Testing, MLOps & Tools",
    icon: CheckCircle2,
    skills: [
      { name: "Swagger / OpenAPI", tag: "Interactive API Testing & Contract Documentation" },
      { name: "Application Logging", tag: "Structured Logging, Diagnostic Traces & Monitoring" },
      { name: "Postman", tag: "API Endpoint Validation & Automated Test Suites" },
      { name: "Git & GitHub", tag: "Version Control, Branching & Collaborative Workflows" },
      { name: "Docker", tag: "Application Containerization & Consistent Deployments" },
      { name: "JUnit 5 & Mockito", tag: "Automated Unit Testing & Mock Service Isolation" },
    ],
  },
];

export default function SkillsVisualizer() {
  const [selectedId, setSelectedId] = useState("ai");

  const activeCategory =
    categories.find((c) => c.id === selectedId) || categories[0];

  return (
    <section
      id="skills"
      className="relative w-full py-16 sm:py-24 lg:py-32 px-4 sm:px-8 md:px-14 lg:px-20 bg-[#F3F0E9] text-[#111111] overflow-hidden transition-colors"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 sm:pb-8 border-b border-[#111111]/15 mb-10 sm:mb-16">
          <div className="font-mono text-xs tracking-[0.3em] uppercase text-[#666666] flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#111111]" />
            <span>04 // TECHNICAL SKILLS</span>
          </div>
          <div className="font-mono text-xs tracking-widest text-[#777777] uppercase mt-2 sm:mt-0">
            CORE COMPETENCIES &amp; TOOLING
          </div>
        </div>

        {/* Section Title */}
        <div className="mb-8 sm:mb-14">
          <h2 className="section-clamp font-serif font-light text-[#050505] tracking-tight">
            Technical <span className="italic font-normal">Skills.</span>
          </h2>
          <p className="mt-3 sm:mt-4 font-sans text-base sm:text-lg text-[#555555] max-w-2xl font-light">
            Core competencies across machine learning, process analytics, statistical modeling,
            and production backend systems engineered for scalable data processing.
          </p>
        </div>

        {/* Interactive Layout: Left Category Tabs + Right Detailed Grid & 3D Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          {/* Left Column: Category Navigation Buttons */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-col gap-2">
            {categories.map((cat, idx) => {
              const isSelected = cat.id === selectedId;
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedId(cat.id);
                  }}
                  onMouseEnter={() => soundManager.playHover()}
                  className={`w-full p-3 sm:p-4 rounded-xl flex items-center justify-between transition-all duration-300 text-left border ${
                    isSelected
                      ? "bg-[#050505] text-white border-[#050505] shadow-lg"
                      : "bg-white/60 text-[#333333] border-[#111111]/10 hover:bg-white hover:border-[#111111]/30"
                  }`}
                  data-cursor-label="SELECT"
                >
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Icon className={`w-4 h-4 shrink-0 ${isSelected ? "text-white" : "text-[#666666]"}`} />
                    <span className="font-sans text-xs sm:text-sm font-medium">
                      {cat.title}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[9px] sm:text-[10px] tracking-widest uppercase shrink-0 ${
                      isSelected ? "text-[#AFAFAF]" : "text-[#888888]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </button>
              );
            })}

            {/* Micro 3D Orbit Node Preview */}
            <div className="mt-4 sm:mt-6 rounded-2xl bg-[#E6E6E6]/60 border border-[#111111]/10 p-4 hidden lg:flex flex-col items-center col-span-full">
              <div className="font-mono text-[10px] text-[#666666] tracking-widest uppercase mb-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />
                3D MODEL // SKILLS ORBIT
              </div>
              <div className="w-full h-52 flex items-center justify-center">
                <SkillsOrbit />
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Skill Cells */}
          <div className="lg:col-span-8 flex flex-col w-full">
            <div className="p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-white border border-[#111111]/10 shadow-[0_15px_40px_rgba(0,0,0,0.03)]">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-4 sm:pb-6 border-b border-[#111111]/10 mb-6 sm:mb-8 font-mono text-xs text-[#777777] uppercase">
                <span className="flex items-center gap-2 text-[#111111] font-medium">
                  <span className="w-2 h-2 rounded-full bg-[#111111]" />
                  CATEGORY // {activeCategory.title.toUpperCase()}
                </span>
                <span>{activeCategory.skills.length} TECHNOLOGIES</span>
              </div>

              {/* Skills Matrix Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                {activeCategory.skills.map((skill, sIdx) => (
                  <div
                    key={skill.name}
                    className="p-4 sm:p-5 rounded-xl sm:rounded-2xl bg-[#F3F0E9]/70 border border-[#111111]/08 hover:border-[#111111]/25 hover:bg-[#F3F0E9] transition-all duration-300 group"
                  >
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="font-serif text-xl sm:text-2xl text-[#050505] font-normal group-hover:italic transition-all">
                        {skill.name}
                      </span>
                      <span className="font-mono text-[10px] text-[#888888]">
                        #{sIdx + 1}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] sm:text-xs text-[#666666]">
                      {skill.tag}
                    </p>
                  </div>
                ))}
              </div>

              {/* Engineering note */}
              <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#111111]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-3 font-mono text-[10px] sm:text-[11px] text-[#777777]">
                <span>PRACTICAL EXPERIENCE &amp; PROJECTS</span>
                <span className="text-[#111111]">
                  PROJECT CODE AVAILABLE ON GITHUB ↗
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
