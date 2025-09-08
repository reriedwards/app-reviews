import { useEffect, useState, type JSX } from "react";
import { Virtuoso } from "react-virtuoso";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

import { groupByDate } from "../../utils/reviewGrouping";
import ReviewErrorState from "../error/ErrorAlert";
import LoadMoreButton from "../loader/LoadMoreButton";

import useDebouncedReviewApi from "../../hooks/useDebouncedReviewApi";
import ReviewCount from "./ReviewCount";
import ReviewItem from "./ReviewItem";

/**
 * ReviewList
 *
 * Displays app reviews grouped by date in expandable accordions.
 * Supports infinite scrolling and "load more" functionality.
 *
 * @returns {JSX.Element} The grouped review list UI.
 */
export default function ReviewList(): JSX.Element {
  const {
    reviews,
    isLoading,
    error,
    hasNextPage,
    nextPage,
    isLoadingMore,
    totalReviews,
  } = useDebouncedReviewApi();

  const grouped = groupByDate(reviews);
  const keys = Object.keys(grouped).filter((key) => grouped[key].length > 0);

  const [expandedKey, setExpandedKey] = useState<string | false>(
    keys.length > 0 ? keys[0] : false
  );

  useEffect(() => {
    if (!isLoading) setExpandedKey(keys.length > 0 ? keys[0] : false);
  }, [isLoading, keys.length]);

  if (error) return <ReviewErrorState error={error} />;

  const handleAccordionChange =
    (key: string) => (_: React.SyntheticEvent, isExpanded: boolean) => {
      setExpandedKey(isExpanded ? key : false);
    };

  return (
    <>
      <ReviewCount
        total={totalReviews}
        subtotal={reviews.length}
        isLoading={isLoading}
      />
      {keys.map((key) => (
        <Accordion
          key={key}
          expanded={expandedKey === key}
          onChange={handleAccordionChange(key)}
        >
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="subtitle1">{key}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Virtuoso
              style={{ height: "calc(100vh - 450px)", width: "100%" }}
              data={grouped[key]}
              itemContent={(_, review) => <ReviewItem review={review} />}
            />
          </AccordionDetails>
        </Accordion>
      ))}

      {keys.length > 0 && (
        <LoadMoreButton
          nextPage={nextPage}
          hasNextPage={hasNextPage}
          isLoading={isLoadingMore}
        />
      )}
    </>
  );
}
