import {
  Baby,
  Leaf,
  ExternalLink,
  Heart,
  BookOpenText,
  Users,
  ClipboardList,
  House,
  NotebookText,
  Headphones,
  ArrowRight,
  Sprout,
  BookOpen,
  UserGroup,
} from "lucide-react";
import Image from "next/image";

export default function Difference() {
  return (
    <div className="min-h-[calc(100svh-4rem)] px-10 items-center flex flex-col gap-3  h-full">
      <div className="flex gap-4 justify-center items-center w-full h-auto">
        <div className="flex gap-4 flex-col">
          <h1 className="text-6xl font-serif leading-[1.3] tracking-wider font-bold w-auto text-[#F5F1ED] ">
            Support, Healing, and{" "}
            <span className="text-[#D58D99] ">Resources.</span>
          </h1>
          <p className="text-xl leading-relaxed text-[#A1A1AA]">
            Parental infidelity can be painful, but children do not have to face
            it alone.
            <br />
            Explore coping tools, professional support, and trusted resources
            for both children and parents
          </p>
        </div>
        <div className="flex gap-4 items-center justify-center w-1/2">
          <Image
            src="/Action.png"
            alt="Action"
            width={700}
            height={700}
            sizes="(min-width: 960px) 50vw, 100vw"
            className="w-full h-auto mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]
        mask-intersect"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 w-full h-1/2 items-center justify-center">
        <div className="flex flex-col gap-4 items-start justify-start border rounded-xl border-[#A1A1AA] py-4 px-6">
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <Baby strokeWidth={1} className="text-[#D58D99] w-15 h-15" />
            <div className="flex flex-col items-start justify-start border-l border-[#A1A1AA] h-full pl-7">
              <h2 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                For Children
              </h2>
              <p className="text-lg leading-relaxed text-[#A1A1AA]">
                Coping tools and support to help you process, heal, and feel
                less alone.
              </p>
            </div>
          </span>
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <div className="flex rounded-full bg-[#D58D99]/20 p-2 w-12 h-12 items-center justify-center">
              <Leaf
                size={28}
                strokeWidth={1}
                className="text-[#D58D99] w-10 h-10"
              />
            </div>
            <a
              target="_blank"
              href="https://counselingcentergroup.com/family-betrayal/"
              className="flex items-start justify-start border-b border-[#A1A1AA] pb-2 w-full h-full relative cursor-pointer"
            >
              <span className="flex flex-col items-start justify-start ">
                <h3 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                  Teen Counseling
                </h3>
                <p className="text-lg leading-relaxed text-[#A1A1AA]">
                  Online therapy for teens (age 13-17) with licensed counselors.
                </p>
              </span>
              <ExternalLink
                size={28}
                strokeWidth={1}
                className="absolute right-0 top-0"
              />
            </a>
          </span>
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <div className="flex rounded-full bg-[#D58D99]/20 p-2 w-12 h-12 items-center justify-center">
              <Heart
                size={28}
                strokeWidth={1}
                className="text-[#D58D99] w-10 h-10"
              />
            </div>
            <a
              target="_blank"
              href="https://www.crisistextline.org/"
              className="flex items-start justify-start pb-2 border-b border-[#A1A1AA] w-full h-full relative cursor-pointer"
            >
              <span className="flex flex-col items-start justify-start ">
                <h3 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                  Crisis Text Line
                </h3>
                <p className="text-lg leading-relaxed text-[#A1A1AA]">
                  Free, 24/7 text support for any emotional crisis. Text HOME to
                  741741.
                </p>
              </span>
              <ExternalLink
                size={28}
                strokeWidth={1}
                className="absolute right-0 top-0"
              />
            </a>
          </span>
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <div className="flex rounded-full bg-[#D58D99]/20 p-2 w-12 h-12 items-center justify-center">
              <BookOpenText
                size={28}
                strokeWidth={1}
                className="text-[#D58D99] w-10 h-10"
              />
            </div>
            <a
              target="_blank"
              href="https://kidshealth.org/"
              className="flex items-start justify-start w-full h-full relative cursor-pointer"
            >
              <span className="flex flex-col items-start justify-start ">
                <h3 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                  KidsHealth - Dealing with Family Problems
                </h3>
                <p className="text-lg leading-relaxed text-[#A1A1AA]">
                  Age appropriate articles and advice on coping with family
                  challenges.
                </p>
              </span>
              <ExternalLink
                size={28}
                strokeWidth={1}
                className="absolute right-0 top-0"
              />
            </a>
          </span>
        </div>

        <div className="flex flex-col gap-4 items-start justify-start border rounded-xl border-[#A1A1AA] py-4 px-6">
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <Users strokeWidth={1} className="text-[#D58D99] w-15 h-15" />
            <div className="flex flex-col items-start justify-start border-l border-[#A1A1AA] h-full pl-7">
              <h2 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                For Parents
              </h2>
              <p className="text-lg leading-relaxed text-[#A1A1AA]">
                Guidance and professional support to help you manage the impact
                on your children.
              </p>
            </div>
          </span>
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <div className="flex rounded-full bg-[#D58D99]/20 p-2 w-12 h-12 items-center justify-center">
              <ClipboardList
                size={20}
                strokeWidth={1}
                className="text-[#D58D99] w-10 h-10"
              />
            </div>
            <a
              target="_blank"
              href="https://www.psychologytoday.com/us"
              className="flex items-start justify-start border-b border-[#A1A1AA] pb-2 w-full h-full relative cursor-pointer"
            >
              <span className="flex flex-col items-start justify-start ">
                <h3 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                  Psychology Today
                </h3>
                <p className="text-lg leading-relaxed text-[#A1A1AA]">
                  Find a licensed family or child therapist near you.
                </p>
              </span>
              <ExternalLink
                size={28}
                strokeWidth={1}
                className="absolute right-0 top-0"
              />
            </a>
          </span>
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <div className="flex rounded-full bg-[#D58D99]/20 p-2 w-12 h-12 items-center justify-center">
              <House
                size={28}
                strokeWidth={1}
                className="text-[#D58D99] w-10 h-10"
              />
            </div>
            <a
              target="_blank"
              href="https://www.aamft.org/"
              className="flex items-start justify-start pb-2 border-b border-[#A1A1AA] w-full h-full relative cursor-pointer"
            >
              <span className="flex flex-col items-start justify-start ">
                <h3 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                  American Association for Marriage and Family Therapy
                </h3>
                <p className="text-lg leading-relaxed text-[#A1A1AA]">
                  Resources and a therapist directory for families dealing with
                  infidelity.
                </p>
              </span>
              <ExternalLink
                size={28}
                strokeWidth={1}
                className="absolute right-0 top-0"
              />
            </a>
          </span>
          <span className="flex items-center justify-start gap-7 w-full h-auto">
            <div className="flex rounded-full bg-[#D58D99]/20 p-2 w-12 h-12 items-center justify-center">
              <NotebookText
                size={28}
                strokeWidth={1}
                className="text-[#D58D99] w-10 h-10"
              />
            </div>
            <a
              target="_blank"
              href="https://www.gottman.com/"
              className="flex items-start justify-start w-full h-full relative cursor-pointer"
            >
              <span className="flex flex-col items-start justify-start ">
                <h3 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                  Gottman Institute - Healing After Infidelity
                </h3>
                <p className="text-lg leading-relaxed text-[#A1A1AA]">
                  Research-based guidance for rebuilding trust and supporting
                  your family.
                </p>
              </span>
              <ExternalLink
                size={28}
                strokeWidth={1}
                className="absolute right-0 top-0"
              />
            </a>
          </span>
        </div>
      </div>

      <div className="flex flex-col w-full h-full p-4 border-t border-[#A1A1AA] mt-2 gap-2">
        <h1 className="w-full h-auto items-start justify-start text-4xl font-bold">
          Coping Resources
        </h1>
        <div className="flex flex-row gap-4 w-full h-auto items-start justify-start">
          <a
            target="_blank"
            href="https://positivepsychology.com/coping-skills-worksheets/"
            className="flex w-1/4 h-full border border-[#A1A1AA] rounded-xl cursor-pointer items-start relative justify-start gap-2 p-1"
          >
            <div className="relative aspect-5/6 w-32 shrink-0 overflow-hidden rounded-xl">
              <Image
                src="/Sunset.png"
                alt="sunset"
                fill
                sizes="96px"
                className="object-cover object-center"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-1 p-2">
              <Headphones
                size={28}
                strokeWidth={2}
                className="text-[#D58D99]"
              />
              <h2 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                Coping Exercises
              </h2>
              <p className="text-lg leading-tight text-[#A1A1AA]">
                Breathing, mindfulness, and stress-relief activities.
              </p>
              <ArrowRight
                size={28}
                strokeWidth={2}
                className="absolute right-2 bottom-2  text-[#D58D99]"
              />
            </div>
          </a>
          <a
            target="_blank"
            href="https://www.nimh.nih.gov/health/topics/caring-for-your-mental-health"
            className="flex w-1/4 h-full border border-[#A1A1AA] rounded-xl cursor-pointer items-start relative justify-start gap-2 p-1"
          >
            <div className="relative aspect-5/6 w-32 shrink-0 overflow-hidden rounded-xl">
              <Image
                src="/Rock.png"
                alt="rock"
                fill
                sizes="96px"
                className="object-cover object-center"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-1 p-2">
              <Sprout size={28} strokeWidth={2} className="text-[#D58D99]" />
              <h2 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                Self-Care Guide
              </h2>
              <p className="text-lg leading-tight text-[#A1A1AA]">
                Simple daily habits to support your emotional well-being.
              </p>
              <ArrowRight
                size={28}
                strokeWidth={2}
                className="absolute right-2 bottom-2  text-[#D58D99]"
              />
            </div>
          </a>
          <a
            target="_blank"
            href="https://www.decideyourlegacy.com/blog/100-journaling-prompts-for-reflection-insight"
            className="flex w-1/4 h-full border border-[#A1A1AA] rounded-xl cursor-pointer items-start relative justify-start gap-2 p-1"
          >
            <div className="relative aspect-5/6 w-32 shrink-0 overflow-hidden rounded-xl">
              <Image
                src="/BookPen.png"
                alt="BookPen"
                fill
                sizes="96px"
                className="object-cover object-center"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-1 p-2">
              <BookOpen size={28} strokeWidth={2} className="text-[#D58D99]" />
              <h2 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                Journaling Prompts
              </h2>
              <p className="text-lg leading-tight text-[#A1A1AA]">
                Reflective questions to process your feelings safely.
              </p>
              <ArrowRight
                size={28}
                strokeWidth={2}
                className="absolute right-2 bottom-2  text-[#D58D99]"
              />
            </div>
          </a>
          <a
            target="_blank"
            href="https://www.buzzfeed.com/chantelleadanna/people-are-sharing-how-their-parents-affair-affected-them"
            className="flex w-1/4 h-full border border-[#A1A1AA] rounded-xl cursor-pointer items-start relative justify-start gap-2 p-1"
          >
            <div className="relative aspect-5/6 w-32 shrink-0 overflow-hidden rounded-xl">
              <Image
                src="/Mountain.png"
                alt="mountain"
                fill
                sizes="96px"
                className="object-cover object-center"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-1 p-2">
              <UserGroup size={28} strokeWidth={2} className="text-[#D58D99]" />
              <h2 className="text-xl font-serif leading-[1.3] tracking-wider font-bold text-[#F5F1ED]">
                You Are Not Alone
              </h2>
              <p className="text-lg leading-tight text-[#A1A1AA]">
                Stories and tips from others who have been through similar
                experiences.
              </p>
              <ArrowRight
                size={28}
                strokeWidth={2}
                className="absolute right-2 bottom-2  text-[#D58D99]"
              />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
