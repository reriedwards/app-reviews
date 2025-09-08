import { Alert, AlertTitle, Box } from "@mui/material";

/**
 * Displays an error.
 *
 * Shows an outlined error alert and the error message below it.
 *
 * @param {string} props.error - The error message to display.
 * @returns {JSX.Element} The rendered error state component.
 */

interface ErrorAlertProps {
  error: string;
}

export default function ErrorAlert({ error }: ErrorAlertProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        mt: 4,
        color: "text.secondary",
        gap: 1,
      }}
    >
      <Alert severity="error" variant="outlined">
        <AlertTitle>Error</AlertTitle>
        {error}
      </Alert>
    </Box>
  );
}
