
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";

const responsibilities = [
  "Assisted with ICT-related activities and technical support.",
  "Worked with office databases and digital records.",
  "Gained practical exposure to web application development.",
  "Assisted with software installation and troubleshooting.",
  "Supported users with computer systems and basic IT requirements.",
];

export default function Experience() {
  return (
    <section id="experience" className="section-dark section-padding">
      <div className="section-container">
        <Reveal>
          <SectionHeading
            eyebrow="Professional journey"
            title="Work"
            highlight="Experience"
            description="Practical experience gained through my IT internship."
          />
        </Reveal>

        <Reveal>
          <div className="max-w-4xl mx-auto glass-card p-6 md:p-10">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 mb-8">
              <div className="flex gap-4">
                <div className="w-14 h-14 shrink-0 rounded-xl bg-violet-500/10 flex items-center justify-center">
                  <BriefcaseBusiness className="text-violet-400" size={27} />
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-bold">
                    IT Intern
                  </h3>
                  <p className="text-violet-400 font-medium mt-1">
                    National Youth Corps
                  </p>
                  <p className="text-slate-400 text-sm mt-1">
                    Wariyapola, Sri Lanka
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2 text-sm text-slate-400">
                <span className="flex items-center gap-2">
                  <CalendarDays size={16} />
                  6-Month Internship
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={16} />
                  Wariyapola
                </span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-7">
              <h4 className="font-semibold text-white mb-5">
                Responsibilities & Learning
              </h4>

              <ul className="space-y-4">
                {responsibilities.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-400 leading-7">
                    <CheckCircle2
                      size={19}
                      className="text-violet-400 shrink-0 mt-1"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <p className="mt-7 text-xs text-slate-500">
              Internship completed.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
