"use server";

import { getWeatherByCityName } from "@/services/weather";

export async function fetchWeatherAction(city: string) {
  if (!city.trim()) throw new Error("City is required");
  return await getWeatherByCityName(city);
}
