import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";

export default function SortFilter({ value, options, onChange }) {
  return (
    <FormControl fullWidth size="small">
      <InputLabel id="sort-label">Сортировать по</InputLabel>

      <Select
        labelId="sort-label"
        value={value}
        label="Сортировать по"
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <MenuItem key={opt.value} value={opt.value}>
            {opt.label}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
