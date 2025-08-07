"use client";

import { Input } from "@/components/ui/input";
import { SubmitButton } from "./ui/SubmitButton";
import { fetchWeatherAction } from "../actions";
import { useState } from "react";
import { type WeatherApiResponse } from "@/shared/types/weather.types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Image from "next/image";
import { Droplet, Thermometer, Wind } from "lucide-react";
import { motion } from "framer-motion";
import { initialize } from "next/dist/server/lib/render-server";

export default function Home() {
  const [weather, setWeather] = useState<WeatherApiResponse | null>(null);
  const [error, setError] = useState<string>("");

  const handleSearch = async (formData: FormData) => {
    const cityName = formData.get("city") as string;
    try {
      setError("");
      const { data } = await fetchWeatherAction(cityName);
      setWeather(data);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Unknown error occurred");
      }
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

        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-red-700/40 text-red-400 rounded-md p-4"
          >
            {error}
          </motion.div>
        )}

        {weather && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="bg-white/70 backdrop-blur text-center">
              <CardHeader>
                <CardTitle className="text-2xl">
                  <motion.h2 initial={{ scale: 0.5 }} animate={{ scale: 1 }}>
                    {weather.location.name}
                  </motion.h2>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2"
                >
                  <Image
                    src={`https:${weather.current.condition.icon}`}
                    alt={weather.current.condition.text}
                    width={64}
                    height={64}
                  />
                  <p className="text-5xl font-bold">
                    {Math.round(weather.current.temp_c)}℃
                  </p>
                </motion.div>
                <div className="text-gray-600">
                  {weather.current.condition.text}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Thermometer className="w-6 h-6 text-orange-400 mx-auto" />
                    <p className="text-gray-500">Feels like</p>
                    <p className="font-bold">{weather.current.feelslike_c}℃</p>
                  </div>

                  <div>
                    <Droplet className="w-6 h-6 text-blue-400 mx-auto" />
                    <p className="text-gray-500">Humidity</p>
                    <p className="font-bold">{weather.current.humidity}%</p>
                  </div>

                  <div>
                    <Wind className="w-6 h-6 text-teal-400 mx-auto" />
                    <p className="text-gray-500">Feels like</p>
                    <p className="font-bold">{weather.current.wind_mph}m/s</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}
