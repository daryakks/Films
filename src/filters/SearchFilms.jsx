import Paper from "@mui/material/Paper";
import InputBase from "@mui/material/InputBase";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";

export default function SearchFilms({ value, onChange }) {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: "2px 3px",
        mt: 2,
        display: "flex",
        alignItems: "center",
        borderRadius: "4px",
        border: "0.5px solid #292929ff",
        width: 293,
      }}
    >
      <InputBase
        sx={{ ml: 2, flex: 1 }}
        placeholder="Название фильма"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <IconButton sx={{ p: "7px" }}>
        <SearchIcon />
      </IconButton>
    </Paper>
  );
}
