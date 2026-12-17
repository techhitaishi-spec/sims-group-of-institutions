import React from "react";
import {
  Activity,
  ArrowRight,
  FlaskConical,
  HeartHandshake,
  Pill,
  Stethoscope,
  TestTube2,
} from "lucide-react";
import { motion } from "motion/react";
import { PROGRAMS, type Program } from "../data/simsData";
import { Reveal } from "./Reveal";
import type { ModalKind } from "./Navbar";

interface AcademicPathSectionProps {
  onOpenModal: (kind: ModalKind, context?: string) => void;
}

const FLAGSHIP_GLASS_PROGRAMS: Array<{
  program: Program;
  icon: React.ElementType;
}> = [
  { program: PROGRAMS[0], icon: FlaskConical },
  { program: PROGRAMS[1], icon: Pill },
  { program: PROGRAMS[2], icon: TestTube2 },
  { program: PROGRAMS[3], icon: Stethoscope },
  { program: PROGRAMS[4], icon: HeartHandshake },
  { program: PROGRAMS[5], icon: Activity },
];

export function AcademicPathSection({ onOpenModal }: AcademicPathSectionProps) {
  return (
    <section
      id="programs"
      className="relative overflow-hidden bg-[#0B2E1B] py-16 text-[#FCF9F2] lg:py-22"
    >
      {/* Blurred Sunlit Campus Architecture Backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/src/assets/images/hero_sims_campus_aerial_1797070182033.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full scale-105 object-cover object-center blur-[7px] brightness-[0.72]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#082415]/92 via-[#0D3520]/72 to-[#092717]/82" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#082415]/45 via-transparent to-[#082415]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* Left Editorial Heading & View All Programs CTA */}
          <Reveal direction="left" className="lg:col-span-3">
            <h2 className="font-editorial text-4xl font-semibold leading-[1.06] text-[#FCF9F2] sm:text-5xl">
              Our
              <br />
              Programs
            </h2>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#EFE8D8]/90">
              Empowering you with knowledge, clinical skills, and compassionate healthcare
              leadership.
            </p>

            <div className="mt-5 h-[1.5px] w-10 bg-[#E6C87E]" />

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onOpenModal("programs", "All")}
                className="inline-flex items-center gap-2 rounded-full border border-[#E6C87E]/80 bg-[#082415]/60 px-6 py-3 text-xs font-semibold text-[#F4E1AC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F6E4B0] hover:bg-[#E6C87E] hover:text-[#14251C] whitespace-nowrap cursor-pointer"
              >
                <span>View All Programs</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </Reveal>

          {/* Right Frosted-Glass Program Showcase Strip (6 Flagship Degrees) */}
          <div className="lg:col-span-9">
            <div className="rounded-3xl border border-[#FAF6EC]/20 bg-[#082314]/32 p-3.5 backdrop-blur-md sm:p-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
                {FLAGSHIP_GLASS_PROGRAMS.map(({ program, icon: Icon }, idx) => (
                  <motion.button
                    key={program.id}
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.5,
                      delay: idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => onOpenModal("programs", program.department)}
                    className="group relative flex min-h-[245px] flex-col items-center justify-between rounded-2xl border border-[#FAF6EC]/35 bg-gradient-to-b from-[#FAF6EC]/18 via-[#123A24]/38 to-[#072013]/68 px-3.5 py-6 text-center shadow-[0_14px_34px_rgba(5,18,11,0.3)] backdrop-blur-lg transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F0DC9E]/85 hover:from-[#FAF6EC]/24 hover:to-[#0A2C19]/82 cursor-pointer"
                  >
                    {/* Crisp White Outline Program Icon */}
                    <span className="flex h-12 w-12 items-center justify-center text-[#FCF9F2] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#F4E1AC]">
                      <Icon className="h-9 w-9 stroke-[1.5]" />
                    </span>

                    {/* Program Name */}
                    <div className="my-3">
                      <h3 className="text-[13.5px] font-semibold leading-snug text-[#FCF9F2]">
                        {program.name}
                      </h3>
                      <span className="mt-2 block text-[10.5px] font-medium text-[#E8D29B]/85">
                        {program.duration.split(" ")[0]} {program.duration.split(" ")[1]}
                      </span>
                    </div>

                    {/* Subtle Gold Hairline & Explore Link */}
                    <div className="w-full">
                      <div className="mx-auto mb-3 h-[1px] w-10 bg-gradient-to-r from-transparent via-[#E6C87E]/60 to-transparent" />
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FCF9F2] transition-colors group-hover:text-[#F4E1AC]">
                        <span>Explore</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
