import type { CityOption, CurrentWeather } from '@/types/weather';

const API_KEY = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
const BASE_URL = 'https://api.weatherapi.com/v1';

type WeatherApiSearchItem = {
    id: number;
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
};

type WeatherApiCurrentResponse = {
    location: {
        name: string;
        region: string;
        country: string;
    };
    current: {
        temp_c: number;
        feelslike_c: number;
        humidity: number;
        wind_kph: number;
        condition: {
            text: string;
            icon: string;
        };
    };
};

function ensureApiKey() {
    if (!API_KEY) {
        throw new Error('Missing NEXT_PUBLIC_WEATHER_API_KEY');
    }
}

export async function searchCities(query: string): Promise<CityOption[]> {
    ensureApiKey();

    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
        return [];
    }

    const response = await fetch(
        `${BASE_URL}/search.json?key=${API_KEY}&q=${encodeURIComponent(trimmedQuery)}`,
    );

    if (!response.ok) {
        throw new Error('Failed to search cities');
    }

    const data: WeatherApiSearchItem[] = await response.json();

    return data.map((item) => ({
        id: String(item.id),
        name: item.name,
        region: item.region,
        country: item.country,
        lat: item.lat,
        lon: item.lon,
    }));
}

export async function getCurrentWeather(city: CityOption): Promise<CurrentWeather> {
    ensureApiKey();

    const response = await fetch(
        `${BASE_URL}/current.json?key=${API_KEY}&q=${city.lat},${city.lon}&aqi=no`,
    );

    if (!response.ok) {
        throw new Error('Failed to fetch current weather');
    }

    const data: WeatherApiCurrentResponse = await response.json();

    return {
        cityId: city.id,
        cityName: data.location.name,
        region: data.location.region,
        country: data.location.country,
        temperatureC: data.current.temp_c,
        feelsLikeC: data.current.feelslike_c,
        humidity: data.current.humidity,
        windKph: data.current.wind_kph,
        conditionText: data.current.condition.text,
        conditionIcon: data.current.condition.icon.startsWith('//')
            ? `https:${data.current.condition.icon}`
            : data.current.condition.icon,
    };
}
