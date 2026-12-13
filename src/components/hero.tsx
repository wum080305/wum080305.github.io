import Link from "next/link";
import Image from "next/image";
import { TextAnimate } from "@/components/ui/text-animate";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative min-h-[calc(100svh-4rem)] px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 py-12 h-full">
      <div className="flex flex-col gap-4">
        <TextAnimate
          as="p"
          className="text-[#D58D99] font-semibold text-lg tracking-widest"
        >
          Parental Infidelity
        </TextAnimate>
        <h1 className="text-6xl font-serif leading-[1.3] items-start tracking-wider text-[#F5F1ED] font-bold">
          <TextAnimate as="span">
            A Broken Trust Affects More Than
          </TextAnimate>{" "}
          <TextAnimate as="span" className="italic text-[#D58D99]">
            Two People.
          </TextAnimate>
        </h1>

        <TextAnimate
          as="p"
          className="text-lg leading-relaxed
                        text-[#A1A1AA] max-w-lg"
        >
          Explore the impacts of parental infidelity on children and discover help resources
          for both the parents and the children. 
        </TextAnimate>
        <div className="flex items-center justify-start mt-2">
          <a
            href="#issue"
            className="bg-[#D58D99] text-[#161822]
                         px-6 py-3 rounded-full font-medium"
          >
            <TextAnimate as="span" className="text-[#161822]">
              Explore the Issue ↓
            </TextAnimate>
          </a>
        </div>
      </div>
      <div className="w-full">
        <Image
          src="/Argue.png"
          alt="Argue"
          width={700}
          height={700}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="h-auto w-full mask-[radial-gradient(ellipse_at_center,black_35%,transparent_72%)]"
        />
      </div>
      <div className="absolute bottom-0 left-0 w-full h-auto flex flex-col">
        <p className="text-center text-[#A1A1AA] text-sm mb-1">
          Scroll down to explore
        </p>
        <ArrowDown
          size={28}
          strokeWidth={2}
          className="mx-auto mb-6 text-[#A1A1AA] "
        />
      </div>
    </div>
  );
}
