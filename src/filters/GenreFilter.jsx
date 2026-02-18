import { Autocomplete, TextField, Checkbox, Popper } from "@mui/material";

const StyledPopper = (props) => (
  <Popper
    {...props}
    placement="bottom-start"
    modifiers={[
      {
        name: "flip",
        enabled: false, // ❗️запрещаем переворачиваться вверх
      },
      {
        name: "preventOverflow",
        enabled: true,
      },
    ]}
  />
);

export default function GenreFilter({
  genres = [],
  selectedGenres = [],
  onToggle = () => {},
}) {
  return (
    <Autocomplete
      multiple
      options={genres}
      value={genres.filter((g) => selectedGenres.includes(g.id))}
      disableCloseOnSelect
      getOptionLabel={(option) => option.name}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      PopperComponent={StyledPopper}   // 👈 ВАЖНО
      renderOption={(props, option, { selected }) => (
        <li {...props}>
          <Checkbox sx={{ mr: 1 }} checked={selected} />
          {option.name}
        </li>
      )}
      renderInput={(params) => (
        <TextField {...params} label="Жанры" />
      )}
      onChange={(event, newValue) => {
        onToggle(newValue.map((g) => g.id));
      }}
    />
  );
}
