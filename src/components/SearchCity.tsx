'use client';

import { useEffect, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce';
import { useCitySearch } from '@/hooks/useCitySearch';
import { useWeatherStore } from '@/store/WeatherStore';
import type { CityOption } from '@/types/weather';

export function SearchCity() {
    const [query, setQuery] = useState('');
    const [isManuallyClosed, setIsManuallyClosed] = useState(false);

    const wrapperRef = useRef<HTMLDivElement | null>(null);

    const debouncedQuery = useDebounce(query, 400);

    const { cities = [], isLoading, isError } = useCitySearch(
        debouncedQuery.length >= 2 ? debouncedQuery : ''
    );

    const setSelectedCity = useWeatherStore((state) => state.setSelectedCity);

    const isOpen = query.trim().length >= 2 && !isManuallyClosed;

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (!wrapperRef.current?.contains(event.target as Node)) {
                setIsManuallyClosed(true);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleSelectCity = (city: CityOption) => {
        setSelectedCity(city);
        setQuery(``);
        setIsManuallyClosed(true);
    };

    return (
        <div ref={wrapperRef} className="relative w-full max-w-xl">
            <Input
                value={query}
                onChange={(event) => {
                    setQuery(event.target.value);
                    setIsManuallyClosed(false);
                }}
                onFocus={() => {
                    if (query.trim().length >= 2) {
                        setIsManuallyClosed(false);
                    }
                }}
                placeholder="Search city..."
                className="h-11"
                aria-expanded={isOpen}
                aria-controls="city-list"
                aria-autocomplete="list"
            />

            {isOpen && (
                <div
                    id="city-list"
                    role="listbox"
                    className="absolute top-full z-10 mt-2 w-full rounded-md border bg-background shadow-md"
                >
                    {isLoading && (
                        <div className="px-4 py-3 text-sm text-muted-foreground">
                            Searching...
                        </div>
                    )}

                    {isError && (
                        <div className="px-4 py-3 text-sm text-red-500">
                            Failed to load cities.
                        </div>
                    )}

                    {!isLoading && !isError && cities.length === 0 && (
                        <div className="px-4 py-3 text-sm text-muted-foreground">
                            No cities found.
                        </div>
                    )}

                    {!isLoading &&
                        !isError &&
                        cities.map((city) => (
                            <button
                                key={city.id}
                                type="button"
                                role="option"
                                onClick={() => handleSelectCity(city)}
                                className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-muted"
                            >
                                <span>{city.name}</span>
                                <span className="text-muted-foreground">
                  {city.region ? `${city.region}, ` : ''}
                                    {city.country}
                </span>
                            </button>
                        ))}
                </div>
            )}
        </div>
    );
}