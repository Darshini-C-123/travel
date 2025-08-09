"use client";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { LuSend } from "react-icons/lu";
import {
  GetPlaceDetails,
  PHOTO_REF_URL,
} from "@/app/create-trip/components/GlobalApi";
import placeHolderImage from "@/images/plane.jpg";
import { ViewTripProps } from "./ViewTripComponent";
import Image from "next/image";

const InfoSection = ({ trip }: { trip: ViewTripProps }) => {
  const [photoUrl, setPhotoUrl] = useState<string>();

  useEffect(() => {
    if (trip && trip?.userSelection) GetPlacePhoto();
  }, [trip]);
  const GetPlacePhoto = async () => {
    const data = {
      textQuery: trip?.userSelection?.location?.label,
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
    <div>
      <Image
        src={photoUrl || placeHolderImage}
        alt="Trip Image"
        className="h-[340px] w-full object-cover rounded-xl"
        height={340}
        width={340}
      />

      <div className="flex justify-between items-center">
        <div className="my-5 flex flex-col gap-2">
          <h2 className="font-bold text-2xl ">
            {trip?.userSelection?.location?.label}
          </h2>
          <div className="flex gap-5 ">
            <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md">
              📅{trip?.userSelection?.numberOfDays} day
            </h2>
            <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md">
              💸 {trip?.userSelection?.budget}
            </h2>
            <h2 className="p-1 px-3 bg-gray-200 rounded-full text-gray-500 text-xs md:text-md">
              💸 {trip?.userSelection?.traveler}
            </h2>
          </div>
        </div>

        <Button>
          <LuSend />
        </Button>
      </div>
    </div>
  );
};

export default InfoSection;
