import { useEffect, useState } from "react";
import { useFilterStore, type FilterState } from "../store/filters";

interface PaginatedFilters extends FilterState {
  page: number;
  setPage: (page: number) => void;
}

/**
 * Custom hook to manage paginated filters.
 * Resets the page to 1 whenever the keyword or rating filter changes.
 *
 * @returns {PaginatedFilters} - Current filter state with pagination.
 */
export default function usePaginatedFilters(): PaginatedFilters {
  const filter = useFilterStore();
  const [page, setPage] = useState(1);

  // Reset page to 1 when keyword or rating changes
  useEffect(() => {
    setPage(1);
  }, [filter.keyword, filter.rating]);

  return { ...filter, page, setPage };
}
