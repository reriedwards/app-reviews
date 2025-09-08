import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Avatar from "@mui/material/Avatar";
import { useContext, type JSX } from "react";
import { ReviewContext } from "../../context/reviewContext";

/**
 * Header section for the page
 * Displays the name, description and an avatar for the page
 */

export default function PageHeader(): JSX.Element {
  const { name, description } = useContext(ReviewContext);

  return (
    <Box mb={4}>
      <Typography variant="h4" component="h1" gutterBottom sx={{ mt: 4 }}>
        App Reviews
      </Typography>
      <Stack direction="row" spacing={2} alignItems="center">
        <Avatar
          sx={{
            bgcolor: "#00A67E",
            width: 50,
            height: 50,
          }}
          data-testid="page-avatar"
        />
        <Box>
          <Typography
            variant="subtitle1"
            fontWeight="bold"
            data-testid="page-name"
          >
            {name}
          </Typography>
          <Typography
            variant="body2"
            color="textSecondary"
            data-testid="page-description"
          >
            {description}
          </Typography>
        </Box>
      </Stack>
    </Box>
  );
}
