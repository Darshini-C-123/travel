import React from "react";
import PlaceCardItem from "./PlaceCardItem";
import { ViewTripProps } from "./ViewTripComponent";

const PlacesToVisit = ({ trip }: { trip: ViewTripProps }) => {
  return (
    <div className="mt-5">
      <h2 className="font-bold text-lg">Places to Visit</h2>

      {trip?.tripData &&
        Object.keys(trip?.tripData?.itinerary).map((item, index) => {
          const key = trip?.tripData?.itinerary[item];

          return (
            <div key={index}>
              <h2 className="font-medium text-lg">
                {item.replace("day", "Day ")}
              </h2>
              <div className="grid md:grid-cols-2 gap-5">
                {key?.activities.map((act, index) => (
                  <div key={index} className="my-3">
                    <h2 className="font-bold text-sm text-orange-600">
                      {act.time}
                    </h2>
                    <PlaceCardItem place={act} />

                    {/* <h2>{act.place_name}</h2> */}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default PlacesToVisit;
