"use client";

import { Input } from "@/components/ui/input";
import { SubmitButton } from "./ui/SubmitButton";
import { fetchWeatherAction } from "../actions";

export default function Home() {
  const handleSearch = async (formData: FormData) => {
    const cityName = formData.get("city") as string;
    try {
      const data = await fetchWeatherAction(cityName);
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-400 to-blue-500 p-4 flex items-center justify-center">
      <div className="w-full max-w-md space-y-4">
        <form className="flex gap-2" action={handleSearch}>
          <Input
            name="city"
            type="text"
            placeholder="Enter city name"
            className="bg-white/90"
          />
          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
