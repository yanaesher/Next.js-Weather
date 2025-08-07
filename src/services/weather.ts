import type { WeatherApiResponse } from "@/shared/types/weather.types";

const WEATHER_BASE_URL = "http://api.weatherapi.com/v1/";

export async function getWeatherByCityName(
  cityName: string
): Promise<{ data: WeatherApiResponse }> {
  if (!cityName.trim()) throw new Error("City is required");
  const res = await fetch(
    `${WEATHER_BASE_URL}current.json?key=${process.env.WEATHER_API_KEY}&q=${cityName}&aqi=no`
  );
  if (!res.ok) throw new Error("Failed to get current weather");
  const data = await res.json();
  return { data };
}
