"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import {
  generateAiPrompt,
  SelectBudgetList,
  SelectTravelsList,
} from "./constants/options";
import { Button } from "@/components/ui/button";
import toast, { Toaster } from "react-hot-toast";
import { chatSession } from "./components/AIModel";
import { signIn, useSession } from "next-auth/react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { FaGoogle } from "react-icons/fa";
import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebaseConfig";
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { useRouter } from "next/navigation";

const TripForm = dynamic(() => import("./components/TripForm"), {
  ssr: false,
  loading: () => <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />,
});

type FormData = {
  location?: {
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
  // numberOfDays?: string; // Days are stored as a string from the input field
  budget?: string;
  startDate?: string;
  endDate?: string;
  traveler?: string;
};

const CreateTrip = () => {
  const [formData, setFormData] = useState<FormData>({});

  const [openDialog, setOpenDialog] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);

  const { data: session } = useSession();

  const router = useRouter();

  const handleInputChange = (
    name: keyof FormData,
    value: FormData[keyof FormData]
  ) => {
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  const calculateNumberOfDays = (start: string, end: string) => {
    const startDateObj = new Date(start);
    const endDateObj = new Date(end);
    const diffTime = endDateObj.getTime() - startDateObj.getTime();
    const diffDays = diffTime / (1000 * 60 * 60 * 24); // Convert milliseconds to days
    return Math.ceil(diffDays);
  };

  const onGenerateTrip = async () => {
    const noOfDays = calculateNumberOfDays(
      formData.startDate,
      formData.endDate
    );
    if (Number(noOfDays) > 5) {
      toast.error("Please enter trip less than 5 days");
      return;
    }

    if (
      !formData.location ||
      !formData.startDate ||
      !formData.budget ||
      !formData.traveler
    ) {
      toast.error("Please fill the form!");
      return;
    }

    const FINAL_PROMPT = generateAiPrompt
      .replace("{location}", formData.location.label)
      .replace("{startDate}", formData.startDate)
      .replace("{endDate}", formData.endDate)
      .replace("{budget}", formData.budget)
      .replace("{traveler}", formData.traveler)
      .replace("{numberOfDays}", noOfDays.toString());

    if (!session?.user) {
      setOpenDialog(true);
      return;
    }

    setLoading(true);

    const result = await chatSession.sendMessage(FINAL_PROMPT);

    saveAiTrip(result?.response?.text());
    setLoading(false);
  };

  const saveAiTrip = async (tripData: string) => {
    setLoading(true);

    const docId = Date.now().toString();

    await setDoc(doc(db, "AITrips", docId), {
      userSelection: formData,
      tripData: JSON.parse(tripData),
      email: session?.user.email,
      id: docId,
    });
    setLoading(false);

    router.push(`/viewTrip/${docId}`);
  };

  return (
    <>
      <Toaster />

      <div className="sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10">
        <h1 className="font-bold text-3xl">Fill in Your Travel Plans 🏕️🌴 </h1>
        <p className="mt-3 text-gray-500 text-xl">
          Let’s make your trip unforgettable.
        </p>

        <TripForm onInput={handleInputChange} />

        <div>
          <h2 className="text-xl my-3 font-medium">What is Your Budget? </h2>
          <div className="grid grid-cols-3 gap-5 mt-5">
            {SelectBudgetList.map((item) => (
              <div
                key={item.id}
                onClick={() => handleInputChange("budget", item.title)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg
                  ${formData.budget === item.title && "shadow-lg border-black"}
                  `}
              >
                <h2 className="text-4xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <h2 className="text-sm text-gray-500 ">{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-xl my-3 font-medium">
            Who do you plan on traveling with on your next adventure?
          </h2>
          <div className="grid grid-cols-3 gap-5 mt-5">
            {SelectTravelsList.map((item) => (
              <div
                key={item.id}
                onClick={() => handleInputChange("traveler", item.people)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg   ${
                  formData.traveler === item.people && "shadow-lg border-black"
                } `}
              >
                <h2 className="text-4xl">{item.icon}</h2>
                <h2 className="font-bold text-lg">{item.title}</h2>
                <h2 className="text-sm text-gray-500 ">{item.desc}</h2>
              </div>
            ))}
          </div>
        </div>

        <div className="my-10 flex justify-end">
          <Button disabled={loading} onClick={onGenerateTrip}>
            {loading && (
              <AiOutlineLoading3Quarters className="h-7 w-7 animate-spin" />
            )}
            Generate Trip
          </Button>
        </div>
      </div>

      <Dialog open={openDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle></DialogTitle>
            <DialogDescription>
              Sign in with Google
              <Button
                className="nav-link cursor-pointer w-full mt-4 flex gap-4 items-center"
                onClick={() => {
                  setOpenDialog(true);
                  signIn("google");
                }}
              >
                <FaGoogle className="h-7 w-7" />
                Sign In With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CreateTrip;
