"use client";
import { collection, getDocs, query, where } from "firebase/firestore";
import React, { useEffect, useRef, useState } from "react";
import { db } from "../lib/firebaseConfig";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useSession } from "next-auth/react";
import UserTripCard from "./components/UserTripCard";

export interface Trip {
  id: string;
  userSelection: {
    location: {
      label: string;
    };
    numberOfDays: number;
    budget: string;
    traveler: string;
  };
}
const MyTrips = () => {
  const { status, data: session } = useSession();
  const [userTrips, setUserTrips] = useState<Trip[]>([]);
  const hasFetchedTrips = useRef(false);

  useEffect(() => {
    if (status === "authenticated" && session && !hasFetchedTrips.current) {
      hasFetchedTrips.current = true;
      GetUserTrips();
    }
  }, [session]);

  const GetUserTrips = async () => {
    if (session) {
      const q = query(
        collection(db, "AITrips"),
        where("email", "==", session?.user.email)
      );

      const trips: Trip[] = [];

      const querySnapShot = await getDocs(q);

      querySnapShot.forEach((doc) => {
        trips.push({ id: doc.id, ...doc.data() } as Trip);
      });

      setUserTrips(trips);
    }
  };

  if (status === "loading")
    return <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />;

  if (status !== "authenticated")
    return <div>Please log in to see your trips.</div>;
  return (
    <div className="sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10">
      <h2 className="font-bold text-3xl">My Trips</h2>

      <div className="grid grid-cols-2 mt-10 md:grid-cols-3 gap-5">
        {userTrips?.length === 0
          ? [0, 1, 2, 3, 4, 5, 6].map((item, index) => (
              <div
                key={index}
                className="h-[250px] w-full bg-slate-200 animate-pulse rounded-xl"
              ></div>
            ))
          : userTrips?.map((trip, index) => (
              <UserTripCard key={index} trip={trip} />
            ))}
      </div>
    </div>
  );
};

export default MyTrips;
