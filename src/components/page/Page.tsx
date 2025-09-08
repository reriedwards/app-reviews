import Box from "@mui/material/Box";
import Container from "@mui/material/Container";

interface PageProps {
  children: React.ReactNode;
}

export default function Page({ children }: PageProps) {
  return (
    <Box
      sx={{
        bgcolor: "#f5f5f5",
        minHeight: "100vh",
        width: "100%",
        pb: 8,
      }}
    >
      <Container maxWidth="md">{children}</Container>
    </Box>
  );
}
