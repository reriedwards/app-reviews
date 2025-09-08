import { Box, Typography, Rating, CircularProgress } from "@mui/material";
import type { Review } from "../../types/review";
import { formatDistanceToNow } from "date-fns";
import { useState, type JSX } from "react";
import { Link } from "@mui/material";
import useTranslate from "../../hooks/useTranslate";

/**
 * ReviewItem
 *
 * Displays a single review item including title, author, star rating, text, and relative date.
 *
 * @param {Object} props - Component props
 * @param {Review} props.review - Review data
 * @returns {JSX.Element} A styled review card
 *
 * @example
 * const review = {
 *   title: "Great app!",
 *   author: "Edward Akoto",
 *   stars: 5,
 *   review: "Highly recommend this app to everyone.",
 *   date: "2025-08-17",
 * };
 * <ReviewItem review={review} />
 */
export default function ReviewItem({
  review,
}: {
  review: Review;
}): JSX.Element {
  const [text, setText] = useState<string>(review.review);
  const { isTranslating, translate } = useTranslate();

  const onTranslate = async () => {
    const translated = await translate(review.review);
    console.log(translated);
    if (translated) {
      setText(translated);
    }
  };

  return (
    <Box
      sx={{
        p: 2,
        borderBottom: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      {/* Title and Rating */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
        <Typography
          variant="subtitle1"
          fontWeight="bold"
          data-testid="review-item"
        >
          {review.title}
        </Typography>
        <Rating
          value={Number(review.stars)}
          readOnly
          size="small"
          sx={{ mt: 0.5 }}
        />
      </Box>

      {/* Review text */}
      <Typography variant="body2" sx={{ mb: 1 }}>
        {text}
      </Typography>

      {/* Author, relative date and translation*/}

      <Typography variant="caption" color="text.secondary">
        {review.author} ·{" "}
        {formatDistanceToNow(new Date(review.date), { addSuffix: true })} ·{" "}
        <Link
          role="button"
          underline="hover"
          color="primary"
          onClick={onTranslate}
          sx={{
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
          }}
          aria-label="Translate this content"
        >
          Translate
        </Link>
        {isTranslating && (
          <CircularProgress size={8} thickness={5} sx={{ mx: 1 }} />
        )}
      </Typography>
    </Box>
  );
}
