import type { JSX } from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

export default function LoadingSkeleton(): JSX.Element {
  return (
    <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
      <Skeleton variant="rectangular" width={60} sx={{ borderRadius: 1 }} />
      <Skeleton variant="rectangular" width={30} sx={{ borderRadius: 1 }} />
      <Skeleton variant="rectangular" width={60} sx={{ borderRadius: 1 }} />
    </Box>
  );
}
