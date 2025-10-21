import Navbar from "@/components/Navbar";
import Typewriter from "@/components/Typewriter";
import Image from "next/image";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-10">
      <nav className="w-full">
        <Navbar />
      </nav>

      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-center">
        <h1 className="text-7xl font-bold mb-4 text-center sm:text-left">
          <Typewriter />
        </h1>
        <h1 className="text-7xl font-bold mb-4 text-center sm:text-left">
          I am Darren
        </h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 text-center sm:text-left">
          I am a medical doctor with special interest in building exceptional
          digital experiences.
        </p>
      </main>
      {/* <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center"></footer> */}
    </div>
  );
}
