import { HyperText } from "@/components/ui/hyper-text";
import Image from "next/image";
import { UsersRound, MoveRight, UserRound } from "lucide-react";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";

export default function Issue() {
  return (
    <div className="relative min-h-[calc(100svh-4rem)] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 pb-30">
      <div className="flex flex-col gap-4">
        <h1 className="text-7xl font-serif leading-tight tracking-wider text-[#F5F1ED] font-bold">
          <HyperText
            as="span"
            className="text-7xl"
            startOnView
            animateOnHover={false}
          >
            Who Gets
          </HyperText>{" "}
          <HyperText
            as="span"
            startOnView
            animateOnHover={false}
            className="text-[#D58D99] text-7xl italic "
          >
            Left Out
          </HyperText>{" "}
          <HyperText
            as="span"
            startOnView
            animateOnHover={false}
            className="text-7xl"
          >
            of The Conversation?
          </HyperText>
        </h1>

        <HyperText
          as="p"
          className="text-lg leading-relaxed
                        text-[#A1A1AA] font-serif max-w-lg"
          startOnView
          animateOnHover={false}
        >
          Discussions about infidelity often focus on the couple and their
          relationship, overlooking the people who may be hurt the most — the
          children.
        </HyperText>
      </div>
      <div>
        <Image
          src="/parents-arguing.png"
          alt="Argue"
          width={700}
          height={700}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full 
          mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]
        mask-intersect"
        />
      </div>
      <div className="absolute bottom-30 items-center justify-center w-full h-auto flex flex-row gap-15 ">
        <UsersRound strokeWidth={1} className="text-[#A1A1AA] w-30 h-30" />
        <span className="flex flex-col w-70 items-start justify-start text-start">
          <DiaTextReveal
            text="The Conventional Focus"
            textColor="white"
            className="text-2xl font-bold mb-1"
          />
          <DiaTextReveal
            text="The betrayal, the relationship, and the couple's decisions."
            textColor="#A1A1AA"
            className=" text-lg mb-1 leading-tight"
          />
        </span>
        <MoveRight strokeWidth={1} className="text-[#D58D99] mx-5 w-15 h-15" />
        <UserRound strokeWidth={1} className="text-[#D58D99] w-30 h-30" />
        <span className="flex flex-col w-70 items-start justify-start text-start">
          <DiaTextReveal
            text="The Overlooked Reality"
            textColor="white"
            className="text-2xl font-bold mb-1"
          />
          <DiaTextReveal
            text="The emotional and long-term impact on the children."
            textColor="#A1A1AA"
            className=" text-lg mb-1 leading-tight"
          />
        </span>
      </div>
    </div>
  );
}
