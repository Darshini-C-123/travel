"use client";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import GooglePlacesAutocomplete from "react-google-places-autocomplete";

type GooglePlacesValue = {
  label: string;
  value: {
    description: string;
    place_id: string;
    reference: string;
    structured_formatting: {
      main_text: string;
      secondary_text: string;
    };
    terms: Array<{ offset: number; value: string }>;
    types: string[];
  };
};

const TripForm = ({
  onInput,
}: {
  onInput: (name: string, value: GooglePlacesValue | string) => void;
}) => {
  const [value, setValue] = useState<GooglePlacesValue | null>(null);

  const [startDate, setStartDate] = useState<string>(
    new Date().toISOString().split("T")[0]
  );
  const [endDate, setEndDate] = useState<string>("");

  const handleEndDateChange = (date: string) => {
    if (new Date(date) <= new Date(startDate)) {
      alert(
        "End date must be a future date and cannot be the same as the start date."
      );
      return;
    }
    setEndDate(date);
    onInput("endDate", date);
  };

  console.log(value);
  return (
    <div className="mt-20 flex flex-col gap-10">
      <div>
        <h2 className="text-xl my-3 font-medium">
          What is your destination of choice?
        </h2>
        <GooglePlacesAutocomplete
          apiKey="AIzaSyBhclBnFgN3KmWak1YE1tiZBC-6LStk4Pk"
          selectProps={{
            value,
            onChange: (v: GooglePlacesValue) => {
              setValue(v);
              onInput("location", v);
            },
          }}
        />
      </div>
      <div>
        {/* <h2 className="text-xl my-3 font-medium">How many days?</h2> */}
        {/* <Input
          placeholder="Ex: 2"
          type="number"
          onChange={(e) => {
            onInput("numberOfDays", e.target.value);
          }}
        /> */}

        <div>
          <h2 className="text-xl my-3 font-medium">Start Date</h2>
          <Input
            type="date"
            value={startDate}
            min={new Date().toISOString().split("T")[0]} // Ensure no past dates
            onChange={(e) => {
              setStartDate(e.target.value);
              setEndDate(""); // Reset end date to enforce new validation
              onInput("startDate", e.target.value);
            }}
          />
        </div>
        <div>
          <h2 className="text-xl my-3 font-medium">End Date</h2>
          <Input
            type="date"
            value={endDate}
            min={
              new Date(new Date(startDate).getTime() + 24 * 60 * 60 * 1000)
                .toISOString()
                .split("T")[0]
            } // Ensure end date is at least 1 day after the start date
            onChange={(e) => handleEndDateChange(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default TripForm;
