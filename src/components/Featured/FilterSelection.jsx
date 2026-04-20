import React, { useState } from "react";
import { Box, MenuItem, Select, Typography } from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

const FilterSelect = () => {
  // State to track the selected value
  const [selected, setSelected] = useState("Featured");

  // Handle change event for the select component
  const handleChange = (event) => {
    setSelected(event.target.value);
  };

  return (
    <Box sx={{ width: 185, height: 32 }}>
      <Select
        value={selected}
        onChange={handleChange}
        displayEmpty
        IconComponent={KeyboardArrowDownIcon}
        sx={{
          width: "100%",
          height: "100%",
          borderRadius: "7px",
          border: "1px solid #1E293B",
          color: "white",
          "& .MuiSelect-select": {
            paddingLeft: "17px",
            paddingY: "1.5px",
            fontWeight: 700,
            fontSize: "16px",
            letterSpacing: "-0.03em",
            fontFamily: 'Inter',
          },
          "& .MuiSvgIcon-root": {
            right: 5,
            color: "white",
          },
        }}
        MenuProps={{
          PaperProps: {
            sx: {
              borderRadius: "7px",
              marginTop: "4px",
              color: "white",
              border: "1px solid #1E293B",
              bgcolor: "#020817"
            },
          },
        }}
      >
        {["Featured", "Recent", "Popular"].map((option) => (
          <MenuItem key={option} value={option}>
            <Typography
              sx={{
                fontWeight: 700,
                fontSize: "16px",
                letterSpacing: "-0.48px",
              }}
            >
              {option}
            </Typography>
          </MenuItem>
        ))}
      </Select>
    </Box>
  );
};

export default FilterSelect;