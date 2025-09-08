import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import ClearIcon from "@mui/icons-material/Clear";
import { useFilterStore } from "../../store/filters";
import type { JSX } from "react";

/**
 * Filters component for keyword and rating.
 * Allows the user to filter by keyword and rating.
 *
 * @returns {JSX.Element} - Filter UI component.
 */
export default function PageFilters(): JSX.Element {
  const { keyword, rating, setKeyword, setRating } = useFilterStore();

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      alignItems="center"
      mb={4}
    >
      <TextField
        label="Filter by keyword..."
        variant="outlined"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        fullWidth
        slotProps={{
          input: {
            endAdornment: keyword ? (
              <InputAdornment position="end">
                <IconButton
                  onClick={() => setKeyword("")}
                  edge="end"
                  size="small"
                >
                  <ClearIcon />
                </IconButton>
              </InputAdornment>
            ) : null,
          },
        }}
        data-testid="keyword-filter"
      />

      <FormControl sx={{ minWidth: 150 }}>
        <InputLabel id="filter-label">Rating</InputLabel>
        <Select
          labelId="filter-label"
          value={rating}
          label="Rating"
          onChange={(e) => setRating(e.target.value ?? "")}
        >
          <MenuItem value="">All</MenuItem>
          {[1, 2, 3, 4, 5].map((r) => (
            <MenuItem key={r} value={r}>
              {r}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Stack>
  );
}
