import { act, renderHook } from "@testing-library/react";

import useDebouncedReviewApi from "../useDebouncedReviewApi";
import "@testing-library/jest-dom";

describe("useDebouncedReviewApi", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            reviews: [
              {
                id: 1,
                title: "Test review 1",
                stars: 5,
                review: "Great!",
                date: new Date().toISOString(),
                author: "Alice",
              },
              {
                id: 2,
                title: "Test review 2",
                stars: 5,
                review: "Love it!",
                date: new Date().toISOString(),
                author: "Bob",
              },
            ],
            total: 10,
            pages: 1,
          }),
      })
    ) as jest.Mock;
  });

  test("fetches reviews correctly", async () => {
    const { result } = renderHook(() => useDebouncedReviewApi());

    expect(result.current.isLoading).toBe(true);
    expect(result.current.reviews).toEqual([]);

    await act(async () => {
      jest.advanceTimersByTime(500);
    });

    await act(async () => {
      await Promise.resolve();
    });

    expect(result.current.isLoading).toBe(false);
    expect(result.current.reviews.length).toBe(2);
    expect(result.current.reviews[0].title).toBe("Test review 1");
    expect(result.current.totalReviews).toBe(10);
  });
});
