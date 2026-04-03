'use client';

import { useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCurrentWeather } from '@/hooks/useCurrentWeather';
import { useWeatherStore } from '@/store/WeatherStore';

export function WeatherCard() {
    const selectedCity = useWeatherStore((state) => state.selectedCity);
    const addToSearchHistory = useWeatherStore((state) => state.addToSearchHistory);

    const { data, isLoading, isError } = useCurrentWeather(selectedCity);

    useEffect(() => {
        if (!data) return;

        addToSearchHistory({
            cityId: data.cityId,
            cityName: data.cityName,
            region: data.region,
            country: data.country,
            temperatureC: data.temperatureC,
            conditionText: data.conditionText,
            humidity: data.humidity,
            windKph: data.windKph,
            searchedAt: Date.now(),
        });
    }, [data, addToSearchHistory]);

    if (!selectedCity) {
        return (
            <Card>
                <CardContent className="py-6 text-sm text-muted-foreground">
                    Select a city to see current weather.
                </CardContent>
            </Card>
        );
    }

    if (isLoading) {
        return (
            <Card>
                <CardContent className="py-6 text-sm text-muted-foreground">
                    Loading weather...
                </CardContent>
            </Card>
        );
    }

    if (isError) {
        return (
            <Card>
                <CardContent className="py-6 text-sm text-red-500">
                    Failed to load weather data.
                </CardContent>
            </Card>
        );
    }

    if (!data) {
        return (
            <Card>
                <CardContent className="py-6 text-sm text-muted-foreground">
                    No weather data available.
                </CardContent>
            </Card>
        );
    }

    const weather = data;

    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    {weather.cityName}, {weather.country}
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-2">
                <div className="flex items-center gap-3">
                    <img
                        src={weather.conditionIcon}
                        alt={weather.conditionText}
                        width={48}
                        height={48}
                    />
                    <div>
                        <div className="text-3xl font-semibold">{weather.temperatureC}°C</div>
                        <div className="text-sm text-muted-foreground">
                            {weather.conditionText}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>Feels like: {weather.feelsLikeC}°C</div>
                    <div>Humidity: {weather.humidity}%</div>
                    <div>Wind: {weather.windKph} kph</div>
                    <div>Region: {weather.region || '—'}</div>
                </div>
            </CardContent>
        </Card>
    );
}
