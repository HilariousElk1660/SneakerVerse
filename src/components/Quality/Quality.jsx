import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import quality from "./assets/quality.png";
import { Link } from 'react-router-dom';

const Quality = () => {
    return (
        <Box
            sx={{
                width: "100%",
                height: "440px",
                background: '#1E293B',
                position: "relative",
                overflow: "hidden",
            }}
        >
            <Container maxWidth="xl" sx={{ height: "100%", position: "relative" }}>
                <Box
                    sx={{
                        position: "absolute",
                        width: "565px",
                        height: "318px",
                        top: "60px",
                        left: "111px",
                    }}
                >
                    <Box
                        component="img"
                        src={quality}
                        alt="Premium footwear"
                        sx={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                </Box>

                <Box
                    sx={{
                        position: "absolute",
                        width: "637px",
                        top: "126px",
                        left: "749px",
                    }}
                >
                    <Typography
                        variant="h1"
                        color="text.primary"
                        sx={{
                            m: "15px 0",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "700",
                            fontSize: "45px",
                            lineHeight: "55px",
                            letterSpacing: "-0.05em",
                            color: "white"
                        }}
                    >
                        Premium Quality Footwear
                    </Typography>

                    <Typography
                        variant="h6"
                        color="text.secondary"
                        sx={{
                            m: "0 0 25px",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "19px",
                            lineHeight: "29px",
                            letterSpacing: "-0.01em",
                            color: "#94A3B8"
                        }}
                    >
                        Our shoes are crafted with the finest materials and attention to
                        detail, ensuring comfort and style for every step you take.
                    </Typography>

                    <Button
                        variant="contained"
                        color="secondary"
                        sx={{
                            width: "124px",
                            height: "41px",
                            background: "#DD1D4A",
                            color: "white",
                            borderRadius: "5.65px",
                            textTransform: "none",
                            padding: "12px 0",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "13px",
                            lineHeight: "16px",
                        }}
                    >
                        <Link to='/all-products'>Shop Now</Link>
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default Quality;
