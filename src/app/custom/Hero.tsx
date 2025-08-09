import { Button } from "@/components/ui/button";
import Link from "next/link";
import React from "react";

const Hero = () => {
  return (
    <div className="flex flex-col items-center mx-56 gap-9">
      <h1 className="font-extrabold text-[50px] text-center">
        <span className="text-[#f56551] block">
          Your Travel Plans, Simplified Discover
        </span>
        Your Next Adventure!
      </h1>

      <p className="text-xl text-gray-500 text-center">
        Planning a trip can feel overwhelming, but it {`doesn’t`} have to be.
        Enter your destination, travel dates, and preferences, and let us do the
        rest. Discover the best places to visit, activities to enjoy, and even
        the weather forecast to ensure your journey is smooth and memorable.
        Your adventure is just a plan away!
      </p>
      <Link href="/create-trip">
        <Button>Get Started, {`It's`} free</Button>
      </Link>
    </div>
  );
};

export default Hero;
