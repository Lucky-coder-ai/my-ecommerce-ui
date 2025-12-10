import React from "react";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import TextField from "@mui/material/TextField";

// define the component, then export it
const SearchField = ({ value, onChange, onSubmit }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && onSubmit) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <TextField
      size="small"
      variant="outlined"
      placeholder="Search Products..."
      value={value}
      onChange={(e) => onChange(e.target.value)}   // correct prop name/case
      onKeyDown={handleKeyDown}
      InputProps={{                               // must be InputProps (capital I)
        endAdornment: (
          <InputAdornment position="end">
            <IconButton onClick={onSubmit}>
              <SearchIcon />
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

export default SearchField
