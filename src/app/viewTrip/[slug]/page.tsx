import React from "react";
import { Toaster } from "react-hot-toast";
import ViewTripComponent from "./components/ViewTripComponent";

export interface ViewTrip {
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
const ViewTrip = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
  // searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) => {
  const currentPar: { slug: string } = await params;
  return (
    <div>
      <Toaster />
      <ViewTripComponent id={currentPar.slug} />
    </div>
  );
};

export default ViewTrip;
