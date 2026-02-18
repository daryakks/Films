import { Slider, Typography, Stack, Skeleton,Divider } from "@mui/material";

export default function ReleaseFilter({ value, years, onChange }) {
  // Если нет данных — показываем "заглушку"
  if (!years || years.length === 0) {
    return (
      <Stack spacing={2}>
        <Typography variant="subtitle1">Год релиза:</Typography>
        <Skeleton height={50} />
      </Stack>
    );
  }

  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);

  // Если release ещё не установлен — задаём диапазон по умолчанию
  const range = value ?? [minYear, maxYear];

  return (
  <Stack spacing={2} sx={{ mt: 3, mb: 3 }}>
    <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
      Год релиза:
      <Divider sx={{ my: 2 }} />
    </Typography>
    
    <Slider
      value={range}
      onChange={(e, v) => onChange(v)}
      valueLabelDisplay="auto"
      min={minYear}
      max={maxYear}
      step={1}
    />
  </Stack>
);
}
