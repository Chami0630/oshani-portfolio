
import { motion } from "motion/react";
import {
  GraduationCap,
  BriefcaseBusiness,
  Code2,
  Lightbulb,
  ArrowUpRight,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const highlights = [
  {
    icon: GraduationCap,
    title: "Education",
    description: "BTech Undergraduate in Information Technology and Communication",
  },
  {
    icon: BriefcaseBusiness,
    title: "IT Experience",
    description: "Completed a 6-month IT internship at National Youth Corps, Wariyapola",
  },
  {
    icon: Code2,
    title: "Development",
    description: "Interested in building practical web applications and digital solutions",
  },
  {
    icon: Lightbulb,
    title: "Interests",
    description: "Web Development, UI/UX Design and AI-powered tools",
  },
];

export default function About() {
  return (
    <section id="about" className="section-dark section-padding">
      <div className="section-container">

        <Reveal>
          <SectionHeading
            eyebrow="Get to know me"
            title="About"
            highlight="Me"
            description="A little introduction to my background, experience and passion for technology."
          />
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Introduction */}
          <Reveal direction="left">
            <div className="space-y-6">
              <p className="text-2xl md:text-3xl font-semibold leading-relaxed text-white">
                Passionate about creating
                <span className="gradient-text"> meaningful digital experiences.</span>
              </p>

              <p className="text-slate-400 leading-8">
                I'm Chamika Oshani, an Information Technology and
                Communication undergraduate at SIBA Campus, with a strong
                interest in web development and software engineering.
              </p>

              <p className="text-slate-400 leading-8">
                I have completed a six-month IT internship at the National
                Youth Corps, Wariyapola, where I gained practical exposure
                to IT support, database and records management, software
                systems and web application development.
              </p>

              <p className="text-slate-400 leading-8">
                I enjoy learning new technologies, solving problems and
                developing user-friendly applications. My goal is to
                continue growing as a software professional and contribute
                to meaningful technology projects.
              </p>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-violet-400 hover:text-cyan-400 font-semibold transition-colors"
              >
                Explore my projects
                <ArrowUpRight size={18} />
              </a>
            </div>
          </Reveal>

          {/* Highlights */}
          <div className="grid sm:grid-cols-2 gap-5">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -5 }}
                    className="glass-card p-6 h-full"
                  >
                    <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-400/20 flex items-center justify-center mb-5">
                      <Icon size={23} className="text-violet-400" />
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-3">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-400 leading-7">
                      {item.description}
                    </p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
