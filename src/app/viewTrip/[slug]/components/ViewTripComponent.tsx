"use client";
import { db } from "@/app/lib/firebaseConfig";
import { doc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import InfoSection from "./InfoSection";
import HotelSection from "./HotelSection";
import PlacesToVisit from "./PlacesToVisit";
import Footer from "./Footer";
import axios from "axios";

interface GeoCoordinates {
  latitude: number;
  longitude: number;
}

export interface HotelOption {
  description: string;
  geo_coordinates: GeoCoordinates;
  hotel_address: string;
  hotel_image_url: string;
  hotel_name: string;
  price: string;
  rating: number;
}

export interface Activity {
  geo_coordinates: {
    latitude: number;
    longitude: number;
  };
  place_details: string;
  place_image_url: string;
  place_name: string;
  rating: number;
  ticket_pricing: string;
  time_travel: string;
  time?: string;
}

interface ItineraryDay {
  best_time_to_visit: string;
  theme: string;
  activities: Activity[];
}

interface Itinerary {
  day1?: ItineraryDay;
  day2?: ItineraryDay;
  day3?: ItineraryDay;
  [key: string]: ItineraryDay | undefined;
}

interface TripDetails {
  budget: string;
  duration: string;
  days: string;
  location: string;
  travelers: string;
}

interface UserSelection {
  location: {
    label: string;
  };
  budget: string;
  traveler: string;
  numberOfDays: string;
}

interface TripData {
  hotel_options: HotelOption[];
  itinerary: Itinerary;
  trip_details: TripDetails;
}

export interface ViewTripProps {
  id: string;
  email: string;
  tripData: TripData;
  userSelection: UserSelection;
  userExperience?: { text: string; image: string }[];
}

interface WeatherData {
  date: string;
  condition: string;
  maxTemp: number | null;
  minTemp: number | null;
}

const ViewTripComponent = ({ id }: { id: string }) => {
  const [trip, setTrip] = useState<ViewTripProps | null>(null);
  const [location, setLocation] = useState("");
  const [fromDate, setFromDate] = useState("");
  // const [toDate, setToDate] = useState("");
  const [weatherData, setWeatherData] = useState<WeatherData[]>([]);
  // const [error, setError] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [experienceText, setExperienceText] = useState("");
  const [experienceImage, setExperienceImage] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      GetTripData();
    }
  }, [id]);

  //   Get data from fire base
  const GetTripData = async () => {
    const docRef = doc(db, "AITrips", id);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
      const tripData = docSnap.data();
      const location =
        tripData?.userSelection?.location?.label.split(",")[1] ||
        tripData?.userSelection?.location?.label;
      const startDate = tripData?.userSelection?.startDate;
      // const endDate = tripData?.userSelection?.endDate;

      setFromDate(startDate);
      // setToDate(endDate);

      setLocation(location);
      setTrip(tripData as ViewTripProps);
    } else {
      console.log("No document data");
      toast.error("No trip found!");
    }
  };

  // const GetTripData = async () => {
  //   const docRef = doc(db, "AITrips", id);
  //   const docSnap = await getDoc(docRef);

  //   if (docSnap.exists()) {
  //     const tripData = docSnap.data();

  //     // Extract and format the location (only city part)
  //     const location =
  //       tripData?.userSelection?.location?.label?.split(",")[0] ||
  //       tripData?.userSelection?.location?.label;

  //     // Extract and ensure proper date order
  //     const startDate = tripData?.userSelection?.startDate || "";
  //     const endDate = tripData?.userSelection?.endDate || "";

  //     // Ensure startDate is before endDate; if not, adjust accordingly
  //     if (new Date(startDate) > new Date(endDate)) {
  //       // Swap the dates if they are in wrong order
  //       const tempDate = startDate;
  //       setFromDate(endDate);
  //       setToDate(tempDate);
  //     } else {
  //       setFromDate(startDate);
  //       setToDate(endDate);
  //     }

  //     // Sort the itinerary days (e.g., day1, day2, etc.) based on their natural order
  //     const itinerarySorted: Itinerary = {};
  //     if (tripData?.itinerary) {
  //       Object.keys(tripData.itinerary)
  //         .sort((a, b) => {
  //           const dayA = parseInt(a.replace("day", ""));
  //           const dayB = parseInt(b.replace("day", ""));
  //           return dayA - dayB; // Ascending order of day number
  //         })
  //         .forEach((key) => {
  //           itinerarySorted[key] = tripData.itinerary[key];
  //         });
  //     }

  //     // Set the sorted itinerary to state
  //     setTrip({
  //       ...tripData,
  //       itinerary: itinerarySorted
  //     });

  //     // Set location state
  //     setLocation(location);

  //   } else {
  //     console.log("No document found");
  //     toast.error("No trip found!");
  //   }
  // };

  async function fetchWeather() {
    try {
      const API_KEY = "87981308fdae4b6ca9a93149251201"; // Secure your API key in .env.local

      // Calculate the number of days

      // Ensure the days do not exceed the API limit

      // Fetch weather data
      const response = await axios.get(
        `https://api.weatherapi.com/v1/forecast.json`,
        {
          params: {
            key: API_KEY,
            q: location,
            dt: fromDate,
          },
        }
      );

      console.log(response.data);

      const forecastData = response.data.forecast.forecastday.map((day) => ({
        date: day.date,
        maxTemp: day.day.maxtemp_c,
        minTemp: day.day.mintemp_c,
        condition: day.day.condition.text,
      }));

      setWeatherData(forecastData);
    } catch (error) {
      console.log(error);
    }
  }
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 1 * 1024 * 1024) {
        // Check if the file size is greater than 1MB
        toast.error("File size must be less than 1MB!");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        setExperienceImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveExperience = async () => {
    if (!experienceText || !experienceImage) {
      toast.error("Please provide both text and an image!");
      return;
    }

    const docRef = doc(db, "AITrips", id);
    try {
      await updateDoc(docRef, {
        userExperience: arrayUnion({
          text: experienceText,
          image: experienceImage,
        }),
      });
      toast.success("Experience added successfully!");
      setExperienceText("");
      setExperienceImage(null);
      setIsModalOpen(false);
      await GetTripData(); // Refresh data
    } catch (err) {
      console.error(err);
      toast.error("Failed to save experience!");
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setExperienceText("");
    setExperienceImage(null);
  };

  useEffect(() => {
    if (trip) {
      fetchWeather();
    }
  }, [trip]);
  // console.log(error);
  console.log(weatherData);

  return (
    <>
      <Toaster />
      <div className="p-10 md:px-20 lg:px-44 xl:px-56">
        {/* Information Section */}

        <InfoSection trip={trip} />

        <h2>Max Temperature: {weatherData[0]?.maxTemp} ☁️</h2>
        <h2>Condition: {weatherData[0]?.condition}</h2>
        {/* Recommended hotels */}
        <HotelSection trip={trip} />
        {/* Daily plan */}

        <PlacesToVisit trip={trip} />
        {/* Footer */}

        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
            <div className="bg-white p-6 rounded-md w-96">
              <h2 className="text-lg font-semibold mb-4">
                Add Your Experience
              </h2>
              <textarea
                placeholder="Describe your experience..."
                value={experienceText}
                onChange={(e) => setExperienceText(e.target.value)}
                className="w-full border border-gray-300 rounded p-2 mb-4"
              ></textarea>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="mb-4"
              />
              {experienceImage && (
                <img
                  src={experienceImage}
                  alt="Preview"
                  className="w-full h-32 object-cover mb-4"
                />
              )}
              <div className="flex justify-end space-x-2">
                <button
                  onClick={closeModal}
                  className="bg-gray-400 text-white py-2 px-4 rounded"
                >
                  Cancel
                </button>
                <button
                  onClick={saveExperience}
                  className="bg-blue-600 text-white py-2 px-4 rounded"
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        )}
        <div className="flex justify-between mb-3">
          <h2 className="font-bold text-1xl mb-4">Higlights</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="mt-4 bg-blue-600 text-white py-1 px-3 rounded text-sm"
          >
            Add Image
          </button>
        </div>

        {trip?.userExperience &&
          trip?.userExperience.map((item, index) => (
            <div key={index}>
              {item.image && (
                <img
                  src={item.image}
                  style={{ width: 300, height: 300, objectFit: "cover" }}
                />
              )}
              {item.text && <h3 style={{ marginTop: "10px" }}>{item.text}</h3>}
            </div>
          ))}
        <Footer />
      </div>
    </>
  );
};

export default ViewTripComponent;
