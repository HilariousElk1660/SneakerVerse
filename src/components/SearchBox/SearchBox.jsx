import SearchIcon from "@mui/icons-material/Search";
import { Autocomplete, Box, InputAdornment, TextField } from "@mui/material";
import { productData } from '../Products/ProductData.jsx'
import React from "react";

const SearchBox = () => {
    return (
        <Box sx={{ width: "285px" }} className="search__box">
            <Autocomplete
                freeSolo
                options={productData.map((product) => product.name)}
                renderInput={(params) => (
                    <TextField
                        type="text"
                        {...params}
                        variant="outlined"
                        size="small"
                        slotProps={{
                            inputAdornment: {
                                position: "start",
                                children: (
                                    <InputAdornment position="start">
                                        <SearchIcon fontSize="small" sx={{ color: "#94A3B8" }} />
                                    </InputAdornment>
                                ),
                            },
                        }}
                        sx={{
                            width: "100%",
                            "& .MuiOutlinedInput-root": {
                                borderRadius: "6.64px",
                                borderColor: "text.primary",
                                fontSize: "12.3px",
                                fontWeight: 600,
                                color: "#94A3B8"
                            },
                            "& .MuiOutlinedInput-input": {
                                padding: "9px 14px 9px 0",
                                color: "text.disabled",
                                letterSpacing: "0.37px",
                            },
                            "& .MuiInputAdornment-root": {
                                marginLeft: "9px",
                                marginRight: "6px",
                            },
                        }}
                    />
                )}
                ListboxProps={{
                    sx: {
                        "& .MuiAutocomplete-option": {
                            fontSize: "13px",
                            padding: "8px 12px",
                            color: "#334155",
                            scrollbarWidth: "none",
                            "&:hover": {
                                backgroundColor: "#F1F5F9",
                            },
                        },
                    },
                }}
            />
        </Box>
    );
};

export default SearchBox;