import React from "react";
import HotelCard from "./HotelCard";
import { ViewTripProps } from "./ViewTripComponent";

const HotelSection = ({ trip }: { trip: ViewTripProps }) => {
  return (
    <div>
      <h2 className="font-bold text-xl mt-5">Hotel Recommendation </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {trip?.tripData?.hotel_options?.map((item, index) => (
          <HotelCard key={index} hotels={item} />
        ))}
      </div>
    </div>
  );
};

export default HotelSection;
