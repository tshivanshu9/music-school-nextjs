"use client";
import { cn } from "@/utils/utils";
import { InfiniteMovingCards } from "./ui/infinite-moving-cards";

const musicSchoolTestimonials = [
  {
    quote:
      "The courses offered here transformed my understanding of music production. The instructors are top-notch!",
    name: "Alice Johnson",
    title: "Aspiring Music Producer",
  },
  {
    quote:
      "I loved the hands-on approach to learning. The projects helped me apply what I learned in real-world scenarios.",
    name: "Michael Smith",
    title: "Independent Musician",
  },
  {
    quote:
      "The curriculum is comprehensive and well-structured. I've gained so much knowledge in a short time.",
    name: "Sofia Martinez",
    title: "Music Enthusiast",
  },
  {
    quote:
      "Learning from industry professionals gave me insights that I couldn't find elsewhere. Highly recommend!",
    name: "David Lee",
    title: "Sound Engineer",
  },
];

function MusicSchoolTestimonials() {
  return (
    <div className="relative flex h-[40rem] w-full items-center justify-center bg-white dark:bg-black mt-20">
      <div
        className={cn(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]"
        )}
      />

      <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)] dark:bg-black"></div>

      <div className="relative z-10 flex flex-col items-center justify-center w-full">
        <h2 className="text-3xl font-bold text-center mb-8">
          Hear Our Harmony: Voices of Success
        </h2>
        <div className="flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-6xl">
            <InfiniteMovingCards
              items={musicSchoolTestimonials}
              direction="right"
              speed="slow"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MusicSchoolTestimonials;
