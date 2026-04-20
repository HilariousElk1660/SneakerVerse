import React from "react";
import ExpandMore from "@mui/icons-material/ExpandMore";
import { Box, Grid, Paper, Divider, Typography } from "@mui/material";

const sizeOptions = ["7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11"];

const SizeFilter = () => {
    return (
        <Box sx={{
            width: "219px",
            position: "relative",
            marginBottom: "23.61px"

        }}>
            <Box sx={{
                width: "221px",
                position: "relative"

            }}>
                <Box
                    sx={{
                        position: "absolute",
                        width: "219px",
                        height: "1px",
                        bottom: "0px",
                        left: "1px",
                    }}
                />
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "17.34px"
                    }}
                >
                    <Typography
                        variant="caption"
                        sx={{
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "9px",
                            lineHeight: "11px",
                            color: "white"
                        }}
                    >
                        Size
                    </Typography>
                    <ExpandMore
                        sx={{
                            transform: "rotate(180deg)",
                            width: 11,
                            height: 11,
                            cursor: "pointer",
                            color: "white",
                        }}
                    />
                </Box>
                <Grid container spacing={1} sx={{
                    gap: "4px",
                    marginBottom: "12px"
                }}>
                    {sizeOptions.map((size, index) => (
                        <Grid item xs={4} key={index}>
                            <Paper
                                sx={{
                                    width: 69,
                                    height: 27,
                                    borderRadius: "4.72px",
                                    border: "0.67px solid #1E293B",
                                    display: "flex",
                                    cursor: "pointer",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    bgcolor: "transparent",
                                }}
                            >
                                <Typography
                                    sx={{
                                        fontWeight: 800,
                                        color: "common.white",
                                        fontSize: "10.8px",
                                        textAlign: "center",
                                    }}
                                >
                                    {size}
                                </Typography>
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
                <Divider
                    sx={{
                        width: 219,
                        backgroundColor: "#1e293b",
                    }}
                />
            </Box>
        </Box>
    );
};

export default SizeFilter;