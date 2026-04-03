import { useQuery } from '@tanstack/react-query';
import { getCurrentWeather } from '@/lib/api';
import type { CityOption } from '@/types/weather';

export function useCurrentWeather(city: CityOption | null) {
    return useQuery({
        queryKey: ['current-weather', city?.id],
        queryFn: () => getCurrentWeather(city!),
        enabled: Boolean(city),
        staleTime: 5 * 60 * 1000,
    });
}
