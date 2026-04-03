import { create } from 'zustand';
import type { CityOption, SearchHistoryItem } from '@/types/weather';

type WeatherStore = {
    selectedCity: CityOption | null;
    searchHistory: SearchHistoryItem[];

    setSelectedCity: (city: CityOption | null) => void;
    addToSearchHistory: (item: SearchHistoryItem) => void;
    clearSearchHistory: () => void;
};

export const useWeatherStore = create<WeatherStore>()((set) => ({
    selectedCity: null,
    searchHistory: [],

    setSelectedCity: (city) => set({ selectedCity: city }),

    addToSearchHistory: (item) =>
        set((state) => {
            const filteredHistory = state.searchHistory.filter(
                (historyItem) => historyItem.cityId !== item.cityId,
            );

            return {
                searchHistory: [item, ...filteredHistory],
            };
        }),

    clearSearchHistory: () => set({ searchHistory: [] }),
}));
