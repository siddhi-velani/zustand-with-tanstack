import { queryOptions } from '@tanstack/react-query';
import { fetchItems } from '../api/items';

export const itemsQueryOptions = queryOptions({
  queryKey: ['items'],
  queryFn: ({ signal }) => fetchItems(signal),
  staleTime: 60_000,
});
