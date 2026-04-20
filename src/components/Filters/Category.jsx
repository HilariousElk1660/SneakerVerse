import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Box,
  Checkbox,
  Divider,
  FormControlLabel,
  FormGroup,
  Stack,
  Typography,
} from "@mui/material";

const CategoryFilter = () => {
  const [selectedCat, setSelectedCat] = useState({
    running: false,
    casual: false,
    athletic: false,
    formal: false,
  });

  const brands = [
    { id: "running", label: "Running" },
    { id: "casual", label: "Casual" },
    { id: "athletic", label: "Athletic" },
    { id: "formal", label: "Formal" },
  ];

  const handleChange = (event) => {
    setSelectedCat({
      ...selectedCat,
      [event.target.name]: event.target.checked,
    });
  };

  return (
    <Box sx={{
      position: "relative",
      width: "219px",
      marginBottom: "23.61px",
      height: "123px"
    }}>
      <Box sx={{
        width: "221px",
        height: "123px",
        position: "relative"
      }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ 
            width: "100%",
            marginBottom: "17.34px"
           }}
        >
          <Typography
            variant="body2"
            sx={{
              fontFamily: 'Inter',
              fontStyle: "normal",
              fontWeight: "600",
              fontSize: "9px",
              lineHeight: "11px",
              color: "white"
            }}
          >
            Category
          </Typography>
          <ExpandMoreIcon
            sx={{
              transform: "rotate(180deg)",
              cursor: "pointer",
              width: "11px",
              height: "11px",
              color: "white",
            }}
          />
        </Stack>
        <FormGroup sx={{ mt: 1 }}>
          {brands.map((brand) => (
            <FormControlLabel
              key={brand.id}
              control={
                <Checkbox
                  name={brand.id}
                  checked={selectedCat[brand.id]}
                  onChange={handleChange}
                  sx={{
                    width: 11,
                    height: 11,
                    padding: 0,
                    marginRight: 1,
                    "& .MuiSvgIcon-root": { fontSize: 11 },
                    color: "#dd1d4a",
                    "&.Mui-checked": { color: "#dd1d4a" },
                    borderRadius: "2.02px",
                    border: "0.67px solid #dd1d4a",
                  }}
                />
              }
              label={
                <Typography
                  variant="body2"
                  sx={{
                    fontFamily: 'Inter',
                    fontStyle: "normal",
                    fontWeight: "600",
                    fontSize: "9px",
                    lineHeight: "11px",
                    color: "white"
                  }}
                >
                  {brand.label}
                </Typography>
              }
              sx={{
                margin: 0,
                height: 11,
                marginBottom: 1.5,
              }}
            />
          ))}
        </FormGroup>
        <Divider
          sx={{
            position: "absolute",
            bottom: 0,
            left: 1,
            width: 219,
            backgroundColor: "#1e293b",
          }}
        />
      </Box>
    </Box>
  );
};

export default CategoryFilter;