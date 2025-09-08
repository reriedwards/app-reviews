import { useCallback, useEffect, useState } from "react";
import type { Review } from "../types/review";
import usePaginatedFilters from "./usePaginatedFilters";

interface DebouncedApi {
  isLoading: boolean;
  isLoadingMore: boolean;
  reviews: Review[];
  totalReviews: number;
  error: string | null;
  nextPage: () => void;
  hasNextPage: boolean;
}

const BASE_URL = "https://appfigures.com/_u/careers/api/reviews";

/**
 * Custom hook to fetch reviews from the Appfigures API with debounce.
 * Supports keyword and rating filters and paginated loading.
 *
 * @returns {DebouncedApi} - The current state and actions for reviews.
 */
export default function useDebouncedReviewApi(): DebouncedApi {
  const { keyword, rating, page, setPage } = usePaginatedFilters();
  const [isLoading, setIsLoading] = useState(false);
  const [totalPages, setTotalPages] = useState(1);
  const [totalReviews, setTotalReviews] = useState(0);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoading(true);
    setError(null);

    const timeout = setTimeout(() => {
      const params = new URLSearchParams({
        sort: "-date",
        page: page.toString(),
      });

      if (keyword) params.set("q", keyword);
      if (rating) params.set("stars", rating);

      fetch(`${BASE_URL}?${params.toString()}`)
        .then((res) => {
          if (!res.ok) {
            throw new Error(
              "We couldn’t load the reviews right now. Please try again shortly."
            );
          }
          return res.json();
        })
        .then((data) => {
          setReviews((prev) =>
            page > 1 ? [...prev, ...data.reviews] : data.reviews
          );
          setTotalReviews(data.total);
          setTotalPages(data.pages);
        })
        .catch((err: unknown) => {
          setError(
            err instanceof Error ? err.message : "An unknown error occurred."
          );
        })
        .finally(() => setIsLoading(false));
    }, 500);

    return () => clearTimeout(timeout);
  }, [keyword, rating, page]);

  const hasNextPage = page < totalPages;

  const nextPage = useCallback(() => {
    if (hasNextPage) {
      setPage(page + 1);
    }
  }, [page, hasNextPage, setPage]);

  return {
    isLoading: isLoading && page < 2,
    isLoadingMore: isLoading && page > 1,
    reviews,
    totalReviews,
    error,
    hasNextPage,
    nextPage,
  };
}
