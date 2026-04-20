import React from "react";
import { Box, Typography } from "@mui/material";
import CategoryFilter from "../Filters/Category.jsx";
import BrandFilter from "../Filters/Brand.jsx";
import SizeFilter from "../Filters/Size.jsx";
import ColorFilter from "../Filters/Color.jsx";
import PriceFilter from "../Filters/Price.jsx";

const Filters = () => {
  return (
    <>
      <Box sx={{
        width: "282px",
        height: "730px",
        position: "fixed",
        background: "#020817"
      }}>
        <Box sx={{ p: 3 }}>
          <Typography variant="h1" sx={{
            mb: 3,
            fontFamily: 'Inter',
            fontStyle: "normal",
            fontWeight: "700",
            fontSize: "20px",
            lineHeight: "24px",
            color: "white"

          }}>
            All Products
          </Typography>

          <CategoryFilter />
          <BrandFilter />
          <SizeFilter />
          <ColorFilter />
          <PriceFilter />
        </Box>
      </Box>
    </>
  );
};

export default Filters;