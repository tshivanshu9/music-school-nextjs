"use client";
import { AnimatedTooltip } from "./ui/animated-tooltip";
import { WavyBackground } from "./ui/wavy-background";

const instructors = [
  {
    id: 1,
    name: "John Doe",
    designation: "Lead Instructor",
    bio: "Expert in Music Production with 10 years of experience.",
    image:
      "https://unsplash.com/illustrations/happy-cheerful-caucasian-man-avatar-flat-cartoon-vector-illustration-isolated-on-white-background-modern-young-male-character-portrait-in-circle-for-personal-avatar-TRybvuFnWRs",
  },
  {
    id: 2,
    name: "Jane Smith",
    designation: "Songwriter",
    bio: "Renowned Songwriter and Composer.",
    image:
      "https://www.pexels.com/photo/a-woman-with-blue-braided-hair-8638618/",
  },
  {
    id: 3,
    name: "Mike Johnson",
    designation: "Sound Engineer",
    bio: "Professional Sound Engineer and Mixer.",
    image: "/instructors/mike_johnson.jpg",
  },
];

function Instructors() {
  return (
    <div className="relative h-[40rem] overflow-hidden flex items-center justify-center">
      <WavyBackground className="w-full max-w-7xl mx-auto flex flex-col items-center justify-center h-full">
        <h2 className="text-2xl md:text-4xl lg:text-7xl text-white font-bold text-center mb-8">
          Meet Our Instructors
        </h2>
        <p className="text-base md:text-lg text-white text-center mb-4">
          Discover the talented professionals who will guide your musical
          journey!
        </p>
        <div className="flex flex-row items-center justify-center mb-10 w-full ">
          <AnimatedTooltip items={instructors} />
        </div>
      </WavyBackground>
    </div>
  );
}

export default Instructors;
