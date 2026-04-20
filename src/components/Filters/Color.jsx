import React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Box, Stack, Divider, Typography } from "@mui/material";

const colorOptions = [
    { color: "#000000", label: "Black" },
    { color: "#FFFFFF", label: "White" },
    { color: "#EF4444", label: "Red" },
    { color: "#3B82F6", label: "Blue" },
    { color: "#22C55E", label: "Green" },
    { color: "#EAB308", label: "Yellow" },
];

const ColorFilter = () => {
    return (
        <Box sx={{
            position: "relative",
            width: "219px",
            marginBottom: "23.61px",
            height: "66px"
        }}>
            <Box sx={{
                width: "221px",
                height: "66px",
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
                        Color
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
                <Stack
                    direction="row"
                    position="absolute"
                    top="28px"
                    left="1px"
                    spacing={1}
                >
                    {colorOptions.map((option, index) => (
                        <Box
                            key={index}
                            width="22px"
                            height="22px"
                            bgcolor={option.color}
                            borderRadius="10.79px"
                            sx={{
                                border:
                                    option.color === "#FFFFFF" ? "1px solid #e0e0e0" : "none",
                            }}
                        />
                    ))}
                </Stack>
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

export default ColorFilter;