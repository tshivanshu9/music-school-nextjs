"use client";
import { BackgroundBeams } from "@/components/ui/background-beams";
import { useState } from "react";

function page() {
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = () => {
    setQuery("");
    setEmail("");
  };

  return (
    <div className="relative h-[calc(120vh+5rem)] w-full -mt-40">
      <div className="absolute inset-0 h-full w-full scale-[0.80] bg-red-500 bg-gradient-to-r from-blue-500 to-teal-500 blur-3xl" />
      <div className="relative flex h-full flex-col items-center justify-center overflow-hidden border border-gray-800 bg-gray-900 px-4 shadow-xl">
        <h1 className="text-4xl lg:text-7xl font-bold text-white">
          Contact Us
        </h1>
        <p className="flex p-4 text-md text-gray-500">
          Reach out to us for any inquiries or support.
        </p>

        <input
          type="email"
          placeholder="Write your email here"
          className="mt-4 w-full max-w-2xl px-4 py-2
        rounded-md text-white bg-black focus-outline-none focus:ring-2 focus:ring-blue-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          placeholder="Write your message here"
          className="mt-4 w-full max-w-2xl px-4 py-2 rounded-md text-white bg-black focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none h-32"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="border rounded-md mt-4 px-6 py-2 bg-teal-600 hover:bg-teal-900">
          <button className="cursor-pointer" onClick={handleSubmit}>
            Send Message
          </button>
        </div>
      </div>
      <BackgroundBeams className="z-[5]" />
    </div>
  );
}

export default page;
