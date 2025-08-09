"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  GetPlaceDetails,
  PHOTO_REF_URL,
} from "@/app/create-trip/components/GlobalApi";
import placeHolderImage from "@/images/plane.jpg";
import { Activity } from "./ViewTripComponent";

const PlaceCardItem = ({ place }: { place: Activity }) => {
  const [photoUrl, setPhotoUrl] = useState<string>();

  useEffect(() => {
    if (place && place.place_name) GetPlacePhoto();
  }, [place]);

  const GetPlacePhoto = async () => {
    const data = {
      textQuery: place?.place_name,
    };

    await GetPlaceDetails(data).then((res) => {
      const photoUrl = PHOTO_REF_URL.replace(
        "{NAME}",
        res.data.places[0]?.photos[3]?.name
      );

      setPhotoUrl(photoUrl);
    });
  };
  return (
    <Link
      href={`https://www.google.com/maps/search/?api=1&query=${place.place_name}`}
      target="_blank"
    >
      <div className="border rounded-xl p-3 mt-5 flex gap-5 hover:scale-105 transition-all hover:shadow-sm">
        <img
          src={photoUrl ? photoUrl : placeHolderImage.src}
          className="w-[130px] h-[130px] rounded-xl object-cover"
        />

        <div>
          <h2 className="font-bold text-lg"> {place.place_name}</h2>
          <p className="text-sm text-gray-400">{place.place_details}</p>
          <p className="text-sm mt-2">⏰{place.time_travel}</p>
          {/* <Button size="sm">
          <IoLocationSharp />
        </Button> */}
        </div>
      </div>
    </Link>
  );
};

export default PlaceCardItem;
