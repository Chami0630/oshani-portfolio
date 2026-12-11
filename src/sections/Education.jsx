
import {
  GraduationCap,
  Award,
  BookOpen,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const education = [
  {
    icon: GraduationCap,
    type: "Higher Education",
    title: "Bachelor of Technology",
    subject: "Information Technology and Communication",
    institution: "Sri Lanka International Buddhist Academy (SIBA Campus)",
    status: "Undergraduate",
  },
  {
    icon: BookOpen,
    type: "Professional Learning",
    title: "Google UX Design Professional Certificate",
    subject: "UX Research, Design Principles and User Experience",
    institution: "Google / Coursera",
    status: "In Progress – confirm current progress",
  },
];

export default function Education() {
  return (
    <section id="education" className="section-dark section-padding">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Academic background"
            title="Education &"
            highlight="Learning"
            description="My academic journey and ongoing professional development."
          />
        </Reveal>

        <div className="max-w-4xl mx-auto space-y-5">
          {education.map((item, index) => {
            const Icon = item.icon;

            return (
              <Reveal key={item.title} delay={index * 0.1}>
                <div className="glass-card p-6 md:p-8 flex gap-5">
                  <div className="w-14 h-14 shrink-0 rounded-xl bg-violet-500/10 flex items-center justify-center">
                    <Icon size={27} className="text-violet-400" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-widest text-violet-400 mb-2">
                      {item.type}
                    </p>

                    <h3 className="text-lg md:text-xl font-bold mb-2">
                      {item.title}
                    </h3>

                    <p className="text-slate-300 text-sm mb-2">
                      {item.subject}
                    </p>

                    <p className="text-slate-400 text-sm mb-3">
                      {item.institution}
                    </p>

                    <span className="inline-flex items-center gap-2 text-xs text-cyan-300">
                      <Award size={15} />
                      {item.status}
                    </span>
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
