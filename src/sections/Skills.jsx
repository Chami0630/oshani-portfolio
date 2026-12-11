
import {
  Code2,
  Database,
  Palette,
  Server,
  Wrench,
  BrainCircuit,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const skillGroups = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: ["PHP", "Laravel"],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: ["MySQL", "phpMyAdmin"],
  },
  {
    title: "UI/UX Design",
    icon: Palette,
    skills: ["UI Design", "UX Principles", "Responsive Design", "Figma"],
  },
  {
    title: "Tools & Platforms",
    icon: Wrench,
    skills: ["Git", "GitHub", "VS Code", "XAMPP", "Composer", "npm"],
  },
  {
    title: "Emerging Technologies",
    icon: BrainCircuit,
    skills: ["AI Tools", "AI-assisted Development"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section-alt section-padding">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="My capabilities"
            title="Technical"
            highlight="Skills"
            description="Technologies and tools I work with while building and learning modern software solutions."
          />
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <Reveal key={group.title} delay={index * 0.08}>
                <div className="glass-card p-6 h-full">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center mb-5">
                    <Icon className="text-violet-400" size={24} />
                  </div>

                  <h3 className="text-lg font-semibold mb-5">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-2 rounded-lg text-xs text-slate-300 bg-white/5 border border-white/10"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
