import React from "react";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

export default function ResetButton({ onReset }) {
  return (
    <IconButton
      onClick={onReset}
      size="small"
      color="default"
      sx={{
        ml: "auto",
      }}
    >
      <CloseIcon />
    </IconButton>
  );
}
