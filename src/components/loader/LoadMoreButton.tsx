import Box from "@mui/material/Box";
import Button from "@mui/material/Button";

export default function LoadMoreButton({
  nextPage,
  hasNextPage,
  isLoading,
}: {
  nextPage: () => void;
  hasNextPage: boolean;
  isLoading: boolean;
}) {
  return (
    <Box sx={{ mt: 2, textAlign: "center" }}>
      <Button
        variant="contained"
        color="primary"
        onClick={nextPage}
        fullWidth
        sx={{ mt: 2, textTransform: "none" }}
        disabled={!hasNextPage || isLoading}
        loading={isLoading}
      >
        {hasNextPage ? "Load more" : "All loaded"}
      </Button>
    </Box>
  );
}
