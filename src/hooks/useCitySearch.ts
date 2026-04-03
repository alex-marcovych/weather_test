import { useQuery } from '@tanstack/react-query';
import { searchCities } from '@/lib/api';

export function useCitySearch(query: string) {
    const trimmedQuery = query.trim();

    const queryResult = useQuery({
        queryKey: ['city-search', trimmedQuery],
        queryFn: () => searchCities(trimmedQuery),
        enabled: trimmedQuery.length >= 2,
        staleTime: 5 * 60 * 1000,
    });

    return {
        cities: queryResult.data ?? [],
        ...queryResult,
    };
}
