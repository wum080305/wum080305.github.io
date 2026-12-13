import Image from "next/image";
import { HeartOff, HeartCrack, UserRoundShield } from "lucide-react";
import { NumberTicker } from "@/components/ui/number-ticker";

export default function Effect() {
  return (
    <div className="min-h-dvh px-10 items-center flex flex-col gap-15 py-12 h-full">
      <div className="flex gap-4 justify-center items-center w-full h-auto">
        <div className="flex flex-col gap-4 w-full lg:w-2/3">
          <h1 className="text-6xl font-serif leading-[1.3] tracking-wider text-[#F5F1ED] font-bold">
            The Impacts Go
            <p className="text-6xl leading-[1.3] italic tracking-wider text-[#D58D99] font-bold">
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

      <div className="flex gap-4 justify-center items-center w-full h-auto">
        <div className="flex flex-col items-start justify-start gap-2 w-auto border rounded-xl border-[#A1A1AA] p-4">
          <span className="w-full h-auto p-2 flex flex-row items-center px-5 ">
            <HeartOff
              size={50}
              strokeWidth={2}
              className="text-[#D58D99] w-15 h-15 mr-4 "
            />
            <span className="inline-flex items-center border-l border-[#A1A1AA] pl-4 gap-4">
              <p className="text-3xl text-center leading-relaxed text-[#D58D99] max-w-lg">
                <NumberTicker
                  className="text-3xl leading-relaxed text-[#D58D99] max-w-lg"
                  value={80}
                />
                %
              </p>
              <p className="text-3xl leading-relaxed text-white max-w-lg">
                participants
              </p>
            </span>
          </span>
          <span>
            <p className="text-xl leading-relaxed text-[#A1A1AA] max-w-lg px-5">
              reported that parental infidelity negatively influenced their
              attitude towards love.
            </p>
          </span>
        </div>

        <div className="flex flex-col items-start justify-start gap-2 w-auto border rounded-xl border-[#A1A1AA] p-4">
          <span className="w-full h-auto p-2 flex flex-row items-center px-5 ">
            <HeartCrack
              size={50}
              strokeWidth={2}
              className="text-[#D58D99] w-15 h-15 mr-4 "
            />
            <span className="inline-flex items-center border-l border-[#A1A1AA] pl-4 gap-4">
              <p className="text-3xl text-center leading-relaxed text-[#D58D99] max-w-lg">
                <NumberTicker
                  className="text-3xl leading-relaxed text-[#D58D99] max-w-lg"
                  value={75}
                />
                %
              </p>
              <p className="text-3xl leading-relaxed text-white max-w-lg">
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

        <div className="flex flex-col items-start justify-start gap-2 w-auto border rounded-xl border-[#A1A1AA] p-4">
          <span className="w-full h-auto p-2 flex flex-row items-center px-5 ">
            <UserRoundShield
              size={50}
              strokeWidth={2}
              className="text-[#D58D99] w-15 h-15 mr-4"
            />
            <span className="inline-flex items-center border-l border-[#A1A1AA] pl-4 gap-4">
              <p className="text-3xl text-center leading-relaxed text-[#D58D99] max-w-lg">
                <NumberTicker
                  className="text-3xl leading-relaxed text-[#D58D99] max-w-lg"
                  value={70}
                />
                %
              </p>
              <p className="text-3xl leading-relaxed text-white max-w-lg">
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
      <a
        href="https://www.researchgate.net/publication/284068213_A_Family_Affair_Examining_the_Impact_of_Parental_Infidelity_on_Children_Using_a_Structural_Family_Therapy_Framework"
        className="mt-5 flex items-start justify-start w-full"
        target="_blank"
      >
        <p className="text-lg text-[#A1A1AA] mt-5 flex items-start justify-start underline underline-offset-5 p-2 w-full">
          Source: Negash, Sesen, and Martha L. Morgan. “A Family Affair:
          Examining the Impact of Parental Infidelity on Children Using a
          Structural Family Therapy Framework.”
        </p>
      </a>
    </div>
  );
}
