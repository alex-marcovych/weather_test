export type CityOption = {
    id: string;
    name: string;
    region: string;
    country: string;
    lat: number;
    lon: number;
};

export type CurrentWeather = {
    cityId: string;
    cityName: string;
    region: string;
    country: string;
    temperatureC: number;
    conditionText: string;
    conditionIcon: string;
    humidity: number;
    windKph: number;
    feelsLikeC: number;
};

export type SearchHistoryItem = {
    cityId: string;
    cityName: string;
    region: string;
    country: string;
    temperatureC: number;
    conditionText: string;
    humidity: number;
    windKph: number;
    searchedAt: number;
};
