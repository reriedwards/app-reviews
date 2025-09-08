import { renderHook, act } from "@testing-library/react";
import usePaginatedFilters from "../usePaginatedFilters";
import { useFilterStore } from "../../store/filters";

jest.mock("../../store/filters");

describe("usePaginatedFilters hook", () => {
  const setKeyword = jest.fn();
  const setRating = jest.fn();

  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    jest.clearAllMocks();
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

  // helper to mock the Zustand store
  const mockStore = (keyword: string, rating: number) => {
    // @ts-ignore
    useFilterStore.mockReturnValue({
      keyword,
      rating,
      setKeyword,
      setRating,
    });
  };

  it("resets page to 1 when keyword changes", () => {
    mockStore("initial", 5);

    const { result, rerender } = renderHook(() => usePaginatedFilters());

    // Set page to 3 manually
    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(3);

    // Change keyword
    mockStore("new keyword", 5);
    rerender();

    expect(result.current.page).toBe(1);
    expect(result.current.keyword).toBe("new keyword");
  });

  it("resets page to 1 when rating changes", () => {
    mockStore("initial", 5);

    const { result, rerender } = renderHook(() => usePaginatedFilters());

    // Set page to 3 manually
    act(() => result.current.setPage(3));
    expect(result.current.page).toBe(3);

    // Change rating
    mockStore("initial", 4);
    rerender();

    expect(result.current.page).toBe(1);
    expect(result.current.rating).toBe(4);
  });
});
