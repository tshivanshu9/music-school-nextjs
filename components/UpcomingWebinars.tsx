"use client";
import Link from "next/link";
import { HoverEffect } from "./ui/card-hover-effect";

const featuredWebinars = [
  {
    id: 1,
    title: "Mastering Music Production",
    description:
      "Join us for an in-depth webinar on music production techniques.",
    isFeatured: true,
    slug: "mastering-music-production",
  },
  {
    id: 2,
    title: "The Art of Songwriting",
    description:
      "Learn the secrets of crafting compelling songs from industry experts.",
    isFeatured: false,
    slug: "the-art-of-songwriting",
  },
  {
    id: 3,
    title: "Advanced Music Theory",
    description:
      "Explore advanced concepts in music theory to enhance your compositions.",
    isFeatured: true,
    slug: "advanced-music-theory",
  },
  {
    id: 4,
    title: "Live Mixing Techniques",
    description:
      "Discover techniques for live sound mixing in various environments.",
    isFeatured: false,
    slug: "live-mixing-techniques",
  },
];

function UpcomingWebinars() {
  return (
    <div className="p-12 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-teal-600 text-base font-semibold tracking-wide uppercase">
            FEATURED WEBINARS
          </h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
            Enhance your Musical Journey
          </p>
        </div>
        <div className="mt-10">
          <HoverEffect
            items={featuredWebinars.map((webinar) => ({
              title: webinar.title,
              description: webinar.description,
              link: webinar.slug,
            }))}
          />
        </div>
        <div className="mt-10 text-center">
          <Link
            href={"/"}
            className="px-4 py-2 rounded border border-neutral-600 text-neutral-700 bg-white hover:bg-gray-300
          transition duration-200"
          >
            View All Webinars
          </Link>
        </div>
      </div>
    </div>
  );
}

export default UpcomingWebinars;
