import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import Signup from "@/components/Signup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Ambient background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]" />
        <div className="absolute top-3/4 left-1/4 w-[400px] h-[400px] bg-primary-dark/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10">
        <Hero />
        <Countdown />
        <Signup />
        <Footer />
      </div>
    </main>
  );
}