import React, { useState } from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
    Box,
    Button,
    Slider,
    Stack,
    Typography,
} from "@mui/material";

const PriceFilter = () => {
    const [value, setValue] = useState(0);

    const handleSliderChange = (event, newValue) => {
        setValue(newValue);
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
                        Price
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
                <Box>
                    <Slider
                        value={value}
                        onChange={handleSliderChange}
                        max={4000}
                        sx={{
                            color: "#DD1D4A",
                            padding: 0,
                            height: "4px",
                            "& .MuiSlider-thumb": {
                                width: 12,
                                height: 12,
                            },
                        }}
                    />
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            mt: 0.5,
                        }}
                    >
                        <Typography
                            variant="body2"
                            sx={{
                                fontFamily: 'Inter',
                                fontStyle: "normal",
                                fontWeight: "700",
                                fontSize: "9px",
                                lineHeight: "11px",
                                color: "white"
                            }}
                        >
                            R0
                        </Typography>
                        <Typography
                            variant="body2"
                            sx={{
                                fontFamily: 'Inter',
                                fontStyle: "normal",
                                fontWeight: "700",
                                fontSize: "9px",
                                lineHeight: "11px",
                                color: "white"
                            }}
                        >
                            R4000
                        </Typography>
                    </Box>
                </Box>
                <Button
                    variant="contained"
                    fullWidth
                    sx={{
                        mt: 1,
                        backgroundColor: "#dd1d4a",
                        borderRadius: "4.05px",
                        height: 27,
                        fontFamily: 'Inter',
                        fontStyle: "normal",
                        fontWeight: "600",
                        fontSize: "9px",
                        lineHeight: "11px",
                        color: "white",
                        "&:hover": {
                            backgroundColor: "#c41941",
                        },
                    }}
                >
                    Apply Filters
                </Button>
            </Box>
        </Box>
    );
};

export default PriceFilter;