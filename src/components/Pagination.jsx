import Pagination from "@mui/material/Pagination";

export default function CustomPagination({ page, total, onChange }) {
  return (
    <Pagination
  page={page}
  count={Math.min(pageInfo.total_pages, 500)}
  onChange={(e, p) => dispatch(setPage(p))}
/>

  );
}
