const WEATHER_BASE_URL = "http://api.weatherapi.com/v1/";

export async function getWeatherByCityName(cityName: string) {
  const res = await fetch(
    `${WEATHER_BASE_URL}current.json?key=${process.env.WEATHER_API_KEY}&q=${cityName}&aqi=no`
  );
  if (!res.ok) throw new Error("Failed to get current weather");
  return res.json();
}
