"use client";

import {
  GetPlaceDetails,
  PHOTO_REF_URL,
} from "@/app/create-trip/components/GlobalApi";
import React, { useEffect, useState } from "react";
import placeHolderImage from "@/images/plane.jpg";
import Link from "next/link";
import Image from "next/image";
import { Trip } from "../page";

interface UserTripCardProps {
  trip: Trip;
}

const UserTripCard: React.FC<UserTripCardProps> = ({ trip }) => {
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (trip && trip.userSelection) {
      GetPlacePhoto();
    }
  }, [trip]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: trip.userSelection.location.label,
    };

    console.log(data);

    try {
      const res = await GetPlaceDetails(data);
      const photoUrl = PHOTO_REF_URL.replace(
        "{NAME}",
        res.data.places[0]?.photos[3]?.name || ""
      );
      setPhotoUrl(photoUrl);
    } catch (error) {
      console.error("Error fetching place photo:", error);
    }
  };

  return (
    <Link href={`viewTrip/${trip.id}`}>
      <div className="hover:scale-105 transition-all hover:cursor-pointer">
        <Image
          src={photoUrl || placeHolderImage}
          alt="Trip Image"
          className="object-cover rounded-xl h-[250px] w-[250px]"
          height={250}
          width={250}
        />
        <div>
          <h2 className="font-bold text-lg">
            {trip.userSelection.location.label}
          </h2>
          <h2 className="text-sm text-gray-500">
            {trip.userSelection.numberOfDays} days trip with{" "}
            {trip.userSelection.budget} Budget {trip.userSelection.traveler}
          </h2>
        </div>
      </div>
    </Link>
  );
};

export default UserTripCard;
