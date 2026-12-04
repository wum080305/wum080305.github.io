import Image from "next/image";
import {
  Brain,
  GraduationCap,
  UserRoundGroup,
  FileText,
  ArrowRight,
} from "lucide-react";
import { TypingAnimation } from "@/components/ui/typing-animation";
import { TextAnimate } from "@/components/ui/text-animate";
import { Highlighter } from "@/components/ui/highlighter";

export default function Evidence() {
  return (
    <div className="min-h-[calc(100svh-4rem)] px-6 md:px-12 lg:px-20 items-center flex flex-col gap-6 py-12 h-full">
      <div className="flex gap-4 justify-center items-center w-full h-auto">
        <div className="flex flex-col gap-4 w-full lg:w-3/4 text-7xl">
          <TextAnimate className="text-7xl font-serif leading-[1.3] tracking-wider text-[#F5F1ED] font-bold">
            What the Research
          </TextAnimate>{" "}
          <span className="w-auto h-auto flex">
            {" "}
            <Highlighter action="highlight" color="#D58D99" isView={true}>
              Reveals
            </Highlighter>
          </span>
          <p className="text-xl leading-relaxed text-[#A1A1AA] max-w-lg">
            A growing body of research shows that parental infidelity can have
            measurable and lasting effects on children's emotional well-being,
            relationships, and future development.
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full lg:w-1/2">
          <Image
            src="/Research.png"
            alt="Research"
            width={700}
            height={700}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]
            mask-intersect"
          />
        </div>
      </div>
      <div className="flex w-full h-auto items-center justify-center gap-6 ">
        <div className="flex items-center justify-start gap-4 w-1/3 border rounded-xl border-[#A1A1AA] p-6">
          <span className="flex p-4">
            <Brain
              size={28}
              strokeWidth={1}
              className="text-[#D58D99] w-15 h-15"
            />
          </span>
          <span className="flex flex-col items-start justify-center gap-2 px-6 border-l border-[#A1A1AA]">
            <TypingAnimation className="text-3xl leading-relaxed text-white">
              Mental Health
            </TypingAnimation>
            <p className="text-lg leading-relaxed text-[#A1A1AA] max-w-lg">
              Children of parental infidelity are more likely to experience
              anxiety and depression symptoms.
            </p>
          </span>
        </div>
        <div className="flex items-center justify-start gap-4 w-1/3 border rounded-xl border-[#A1A1AA] p-6">
          <span className="flex p-4">
            <GraduationCap
              size={28}
              strokeWidth={1}
              className="text-[#D58D99] w-15 h-15"
            />
          </span>
          <span className="flex flex-col items-start justify-center gap-2 px-6 border-l border-[#A1A1AA]">
            <TypingAnimation className="text-3xl leading-relaxed text-white">
              Academic Impact
            </TypingAnimation>
            <p className="text-lg leading-relaxed text-[#A1A1AA] max-w-lg">
              Studies shows a correlation between family infidelity and lower
              academic performance.
            </p>
          </span>
        </div>
        <div className="flex items-center justify-start gap-4 w-1/3 border rounded-xl border-[#A1A1AA] p-6">
          <span className="flex p-4">
            <UserRoundGroup
              size={28}
              strokeWidth={1}
              className="text-[#D58D99] w-15 h-15"
            />
          </span>
          <span className="flex flex-col items-start justify-center gap-2 px-6 border-l border-[#A1A1AA]">
            <TypingAnimation className="text-3xl leading-relaxed text-white">
              Social Impact
            </TypingAnimation>
            <p className="text-lg leading-relaxed text-[#A1A1AA] max-w-lg">
              Children of parental infidelity are more likely to experience
              trust issues and relationship instability.
            </p>
          </span>
        </div>
      </div>
      <div className="flex flex-col w-full gap-4 p-4 border-t border-[#A1A1AA]">
        <p className="text-4xl text-white font-bold items-start justify-start w-full">
          Key Studies
        </p>
        <div className="flex gap-6 w-full h-auto items-center justify-between ml-10">
          <FileText size={30} strokeWidth={1} className="text-[#D58D99]" />
          <a
            className="flex flex-1 w-full border-b border-[#A1A1AA] items-center h-auto cursor-pointer"
            href="https://doi.org/10.1111/1467-6427.12091"
            target="_blank"
          >
            <p className="text-lg font-bold text-white items-start justify-start w-full">
              Effects of parental infidelity and interparental conflict on
              relational ethics
            </p>
            <p className="text-lg text-[#A1A1AA] flex  items-start justify-start w-full">
              Schmidt, A.E. et al.
            </p>
            <ArrowRight strokeWidth={1} className="w-15 h-15" />
          </a>
        </div>
        <div className="flex gap-6 w-full h-auto items-center justify-between ml-10">
          <FileText size={30} strokeWidth={1} className="text-[#D58D99]" />
          <a
            className="flex flex-1 w-full border-b border-[#A1A1AA] items-center h-auto cursor-pointer"
            href="https://www.researchgate.net/publication/373345867_The_Impact_of_Infidelity_on_Children's_Psychological_Development"
            target="_blank"
          >
            <p className="text-lg font-bold text-white items-start justify-start w-full">
              The Impact of Infidelity on Children’s Psychological Development.
            </p>
            <p className="text-lg text-[#A1A1AA] flex  items-start justify-start w-full">
              Imitinan, Ghina, et al.
            </p>
            <ArrowRight strokeWidth={1} className="w-15 h-15" />
          </a>
        </div>
        <div className="flex gap-6 w-full h-auto items-center justify-between ml-10">
          <FileText size={30} strokeWidth={1} className="text-[#D58D99]" />
          <a
            className="flex flex-1 w-full border-b border-[#A1A1AA] items-center h-auto cursor-pointer"
            href="https://www.proquest.com/docview/963542259?sourcetype=Dissertations%20&%20Theses"
            target="_blank"
          >
            <p className="text-lg font-bold text-white items-start justify-start w-full">
              The Effect of Parental Infidelity on an Adult Child's Sexual
              Attitudes.
            </p>
            <p className="text-lg text-[#A1A1AA] flex  items-start justify-start w-full">
              Pearman, Melissa M.
            </p>
            <ArrowRight strokeWidth={1} className="w-15 h-15" />
          </a>
        </div>
      </div>
    </div>
  );
}
