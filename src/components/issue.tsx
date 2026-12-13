import { HyperText } from "@/components/ui/hyper-text";
import Image from "next/image";
import { UsersRound, MoveRight, UserRound } from "lucide-react";
import { DiaTextReveal } from "@/components/ui/dia-text-reveal";

export default function Issue() {
  return (
    <div className="min-h-dvh px-20 grid grid-cols-2 items-center gap-12 pb-20 pt-12">
      <div className="flex flex-col gap-4 mt-10">
        <h1 className="text-5xl font-serif leading-tight tracking-wider text-[#F5F1ED] font-bold">
          <HyperText
            as="span"
            className="text-6xl "
            startOnView
            animateOnHover={false}
          >
            Who Gets
          </HyperText>{" "}
          <HyperText
            as="span"
            startOnView
            animateOnHover={false}
            className="text-[#D58D99] text-6xl italic "
          >
            Left Out
          </HyperText>{" "}
          <HyperText
            as="span"
            startOnView
            animateOnHover={false}
            className="text-6xl"
          >
            of the Conversation?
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
      <div className="flex flex-col gap-4 w-full h-auto items-center mt-10 justify-center">
        <Image
          src="/parents-arguing.png"
          alt="Argue"
          width={700}
          height={700}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-auto flex
          mask-[linear-gradient(to_right,transparent,black_15%,black_85%,transparent),linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]
        mask-intersect"
        />
      </div>
      <div className="grid items-center gap-5 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] col-span-2 mb-20">
        <div className="flex min-w-0 items-center justify-center gap-4 md:justify-end xl:gap-10">
          <UsersRound
            strokeWidth={1}
            className="h-35 w-35 shrink-0 text-[#A1A1AA] "
          />
          <span className="flex w-full min-w-0 flex-col items-start wrap-anywhere">
            <DiaTextReveal
              text="The Conventional Focus"
              textColor="white"
              className="text-3xl font-bold mb-1"
            />
            <DiaTextReveal
              text="The betrayal, the relationship, and the couple's decisions."
              textColor="#A1A1AA"
              className="text-lg mb-1 leading-tight"
            />
          </span>
        </div>
        <MoveRight
          aria-hidden="true"
          strokeWidth={1}
          className="h-10 w-10 rotate-90 justify-self-center text-[#D58D99] md:h-12 md:w-12 md:rotate-0 lg:h-15 lg:w-15"
        />
        <div className="flex min-w-0 items-center justify-center gap-4 md:justify-start xl:gap-10">
          <UserRound
            strokeWidth={1}
            className="size-35 shrink-0 text-[#D58D99]"
          />
          <span className="flex w-full min-w-0 flex-col items-start wrap-anywhere">
            <DiaTextReveal
              text="The Overlooked Reality"
              textColor="white"
              className="text-3xl font-bold mb-1"
            />
            <DiaTextReveal
              text="The emotional and long-term impact on the children."
              textColor="#A1A1AA"
              className="text-lg mb-1 leading-tight"
            />
          </span>
        </div>
      </div>
    </div>
  );
}
