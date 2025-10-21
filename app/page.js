import Hero from "@/components/asm2/Hero";
import SignInSignUp from "@/components/asm1/SignInSignUp";

export default function Home() {
  return (
    <div className="flex flex-col gap-10">
      <SignInSignUp />
      <Hero />
    </div>
  );
}
