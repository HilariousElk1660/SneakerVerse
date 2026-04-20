import { Box, Button, Container, Typography } from "@mui/material";
import React from "react";
import "@fontsource/inter";
import { Link } from 'react-router-dom';
import HOMEScreenShoe1 from "./assets/shoe.png";
import { text } from "@fortawesome/fontawesome-svg-core";

const Home = () => {
    return (
        <Box sx={{
            position: "relative",
            height: "521px",
            background: "linear-gradient(96.06deg, #08101F 8.56%, #182233 93.93%)",
            overflow: "hidden"
        }}>
            <Box
                component="img"
                src={HOMEScreenShoe1}
                alt="Premium blue sneaker"
                sx={{
                    position: "absolute",
                    width: "759px",
                    height: "664px",
                    top: "-61px",
                    right: 0,
                    objectFit: "cover",
                }}
            />

            <Container>
                <Box sx={{
                    position: "relative",
                    pt: 15,
                    width: "523.98px"
                }}>
                    <Typography
                        variant="h1"
                        sx={{
                            width: "418px",
                            mb: 2,
                            fontFamily: "'Inter-ExtraBold', Helvetica",
                            fontWeight: 800,
                            fontSize: "57px",
                            lineHeight: "57px",
                            letterSpacing: "-2.85px",
                            color: "white",
                        }}
                    >
                        Step Into Style &amp; Comfort
                    </Typography>

                    <Typography
                        variant="body1"
                        sx={{
                            mb: 4,
                            color: "#94A3B8",
                        }}
                    >
                        Discover our premium collection of footwear designed for every
                        occasion. Quality craftsmanship meets modern design.
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button variant="contained" color="primary" sx={{
                            width: "125px",
                            background: "#DD1D4A",
                            color: "white",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "13.29px",
                            lineHeight: "146.38%",
                            borderRadius: "5.69545px"
                        }}>
                            <Link to='/all-products'>Shop Now</Link>
                        </Button>

                        <Button
                            variant="contained"
                            color="secondary"
                            sx={{
                                width: "146px",
                                background: "#020817",
                                border: "0.949242px solid #1E293B",
                                borderRadius: "5.69545px",
                                fontFamily: 'Inter',
                                fontStyle: "normal",
                                fontWeight: "600",
                                fontSize: "13.29px",
                                lineHeight: "146.38%",
                                color: "white"
                            }}
                        >
                            New Arrivals
                        </Button>
                    </Box>
                </Box>
            </Container >
        </Box >
    );
};

export default Home;
