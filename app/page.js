import Hero from "@/components/asm2/Hero";
import SignInSignUp from "@/components/asm1/SignInSignUp";
import Bg from "@/components/asm3/BG";
import Section3 from "@/components/asm3/Section3";
import Asm4 from "@/components/asm4/Asm4";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <SignInSignUp />
      <Hero />
      <Section3 />
      <Asm4 />
    </div>
  );
}
