"use client";
import React from "react";
import { StickyScroll } from "./ui/sticky-scroll-reveal";

const musicSchoolContent = [
  {
    title: "Expert Instructors",
    description:
      "Learn from industry professionals with years of experience in music production, composition, and performance.",
  },
  {
    title: "Comprehensive Curriculum",
    description:
      "Our courses cover a wide range of topics, from music theory to advanced production techniques, ensuring a well-rounded education.",
  },
  {
    title: "Hands-On Learning",
    description:
      "Engage in practical projects and real-world applications to solidify your understanding and skills.",
  },
];

function WhyChooseUs() {
  return (
    <div>
      <StickyScroll content={musicSchoolContent} />
    </div>
  );
}

export default WhyChooseUs;
