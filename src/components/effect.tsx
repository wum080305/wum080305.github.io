import Image from "next/image";
import { HeartOff, HeartCrack, UserRoundShield } from "lucide-react";
import { NumberTicker } from "@/components/ui/number-ticker";

export default function Effect() {
  return (
    <div className="min-h-[calc(100svh-4rem)] px-6 md:px-12 lg:px-20 items-center flex flex-col gap-20 py-12 h-full">
      <div className="flex gap-4 justify-center items-center w-full h-auto">
        <div className="flex flex-col gap-4 w-full lg:w-2/3">
          <h1 className="text-5xl lg:text-7xl font-serif leading-[1.3] tracking-wider text-[#F5F1ED] font-bold">
            The Impacts Go
            <p className="text-5xl lg:text-7xl leading-[1.3] italic tracking-wider text-[#D58D99] font-bold">
              Beyond Childhood.
            </p>
          </h1>
          <p className="text-xl leading-relaxed text-[#A1A1AA] max-w-lg">
            Research shows that parental infidelity can negatively impact
            children's emotional well-being, romantic relationships, and their
            social and emotional development.
          </p>
        </div>
        <div className="flex gap-4 w-full lg:w-1/2">
          <Image
            src="/Effect.png"
            alt="Evidence"
            width={700}
            height={700}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]
        mask-intersect"
          />
        </div>
      </div>

      <div className="flex gap-4 justify-center items-center w-full h-auto mt-7">
        <div className="flex flex-col items-start justify-start gap-4 w-auto border rounded-xl border-[#A1A1AA] p-4">
          <span className="w-full h-auto p-2 flex flex-row items-center px-5 ">
            <HeartOff
              size={50}
              strokeWidth={2}
              className="text-[#D58D99] w-20 h-20 mr-4 "
            />
            <span className="inline-flex items-center border-l border-[#A1A1AA] pl-4 gap-4">
              <p className="text-5xl leading-relaxed text-[#D58D99] max-w-lg">
                <NumberTicker
                  className="text-5xl leading-relaxed text-[#D58D99] max-w-lg"
                  value={80}
                />
                %
              </p>
              <p className="text-4xl leading-relaxed text-white max-w-lg">
                participants
              </p>
            </span>
          </span>
          <span>
            <p className="text-xl leading-relaxed text-[#A1A1AA] max-w-lg px-5">
              reported that parental infidelity influenced their attitude
              towards love.
            </p>
          </span>
        </div>

        <div className="flex flex-col items-start justify-start gap-4 w-auto border rounded-xl border-[#A1A1AA] p-4">
          <span className="w-full h-auto p-2 flex flex-row items-center px-5 ">
            <HeartCrack
              size={50}
              strokeWidth={2}
              className="text-[#D58D99] w-20 h-20 mr-4 "
            />
            <span className="inline-flex items-center border-l border-[#A1A1AA] pl-4 gap-4">
              <p className="text-5xl leading-relaxed text-[#D58D99] max-w-lg">
                <NumberTicker
                  className="text-5xl leading-relaxed text-[#D58D99] max-w-lg"
                  value={75}
                />
                %
              </p>
              <p className="text-4xl leading-relaxed text-white max-w-lg">
                participants
              </p>
            </span>
          </span>
          <span>
            <p className="text-xl leading-relaxed text-[#A1A1AA] max-w-lg px-5">
              reported lasting feelings of betrayal towards their unfaithful
              parent.
            </p>
          </span>
        </div>

        <div className="flex flex-col items-start justify-start gap-4 w-auto border rounded-xl border-[#A1A1AA] p-4">
          <span className="w-full h-auto p-2 flex flex-row items-center px-5 ">
            <UserRoundShield
              size={50}
              strokeWidth={2}
              className="text-[#D58D99] w-20 h-20 mr-4"
            />
            <span className="inline-flex items-center border-l border-[#A1A1AA] pl-4 gap-4">
              <p className="text-5xl leading-relaxed text-[#D58D99] max-w-lg">
                <NumberTicker
                  className="text-5xl leading-relaxed text-[#D58D99] max-w-lg"
                  value={70}
                />
                %
              </p>
              <p className="text-4xl leading-relaxed text-white max-w-lg">
                participants
              </p>
            </span>
          </span>
          <span>
            <p className="text-xl leading-relaxed text-[#A1A1AA] max-w-lg px-5">
              reported a reduced ability to trust their romantic partners
            </p>
          </span>
        </div>
      </div>
      <p className="text-lg text-[#A1A1AA] flex items-start justify-start w-full">
        Source: Negash, Sesen, and Martha L. Morgan. “A Family Affair: Examining
        the Impact of Parental Infidelity on Children Using a Structural Family
        Therapy Framework.”
      </p>
    </div>
  );
}
