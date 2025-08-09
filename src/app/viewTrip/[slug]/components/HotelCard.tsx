"use client";
import {
  GetPlaceDetails,
  PHOTO_REF_URL,
} from "@/app/create-trip/components/GlobalApi";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import placeHolderImage from "@/images/plane.jpg";
import { HotelOption } from "./ViewTripComponent";

const HotelCard = ({ hotels }: { hotels: HotelOption }) => {
  const [photoUrl, setPhotoUrl] = useState<string>();

  useEffect(() => {
    if (hotels && hotels.hotel_name) GetPlacePhoto();
  }, [hotels]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: hotels?.hotel_name,
    };

    await GetPlaceDetails(data).then((res) => {
      const photoUrl = PHOTO_REF_URL.replace(
        "{NAME}",
        res.data.places[0].photos[3].name
      );

      setPhotoUrl(photoUrl);
    });
  };

  return (
    <Link
      href={`https://www.google.com/maps/search/?api=1&query=${hotels.hotel_name},${hotels.hotel_address}`}
      target="_blank"
    >
      <div className="hover:scale-105 transition-all hover:cursor-pointer">
        <img
          src={photoUrl ? photoUrl : placeHolderImage.src}
          className="rounded-xl h-[180px] w-full object-cover "
        />
        <div className="my-2 flex flex-col gap-2">
          <h2 className="font-medium">{hotels?.hotel_name}</h2>
          <h2 className="text-xs text-gray-500">📍{hotels?.hotel_address}</h2>
          <h2 className="text-sm ">💰{hotels?.price}</h2>
          <h2 className="text-sm ">⭐{hotels?.rating}</h2>
        </div>
      </div>
    </Link>
  );
};

export default HotelCard;
