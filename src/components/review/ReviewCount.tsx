import Box from "@mui/material/Box";
import LoadingSkeleton from "../loader/LoadingSkeleton";
import Typography from "@mui/material/Typography";

export default function ReviewCount({
  isLoading,
  subtotal,
  total,
}: {
  isLoading: boolean;
  subtotal: number;
  total: number;
}) {
  return (
    <Box
      sx={{
        mb: 2,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
      }}
    >
      {isLoading ? (
        <LoadingSkeleton />
      ) : (
        <Typography variant="body2" color="textSecondary">
          Showing {subtotal.toLocaleString()} of {total.toLocaleString("en-US")}{" "}
          reviews
        </Typography>
      )}
    </Box>
  );
}
