/**
 * groupReviewsByDate
 *
 * Groups an array of reviews rlative to their date categories.
 *
 * Categories:
 * - "Today"       : Reviews from today
 * - "Yesterday"   : Reviews from yesterday
 * - "This Week"   : Reviews from the current week
 * - "This Month"  : Reviews from the current month
 * - "MMMM yyyy"   : Reviews from previous months, grouped by month and year
 *
 * @param {Review[]} reviews - Array of review objects, each must with a `date` property.
 * @returns {Record<string, Review[]>} An object where keys are date categories and values are arrays of reviews.
 */

import {
  format,
  isToday,
  isYesterday,
  isThisWeek,
  isThisMonth,
} from "date-fns";
import type { Review } from "../types/review";

export function groupByDate(reviews: Review[]) {
  const groups: Record<string, Review[]> = {
    Today: [],
    Yesterday: [],
    "This Week": [],
    "This Month": [],
  };

  reviews.forEach((r) => {
    const date = new Date(r.date);
    if (isToday(date)) groups.Today.push(r);
    else if (isYesterday(date)) groups.Yesterday.push(r);
    else if (isThisWeek(date)) groups["This Week"].push(r);
    else if (isThisMonth(date)) groups["This Month"].push(r);
    else {
      const key = format(date, "MMMM yyyy");
      if (!groups[key]) groups[key] = [];
      groups[key].push(r);
    }
  });

  return groups;
}
