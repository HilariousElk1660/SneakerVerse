import {
    Box,
    Card,
    CardContent,
    CardMedia,
    Grid,
    Link,
    Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import React from "react";
import img1 from './assets/img1.png';
import img2 from './assets/img2.png';
import img3 from './assets/img3.png';

const categoryData = [
    {
        id: 1,
        title: "Men's Shoes",
        image: img1,
        alt: "Men's shoes on beige background",
    },
    {
        id: 2,
        title: "Women's Shoes",
        image: img2,
        alt: "Women's shoes on pink background",
    },
    {
        id: 3,
        title: "Kid's Shoes",
        image: img3,
        alt: "Kid's shoes on colorful background",
    },
];

const CategoryCard = styled(Card)(({ theme }) => ({
    position: "relative",
    width: "419px",
    height: "557px",
    borderRadius: "6.64px",
    backgroundColor: "transparent",
}));

const CategoryImage = styled(CardMedia)(({ theme }) => ({
    width: "286px",
    height: "381px",
    margin: "90px auto 0",
    objectFit: "cover",
}));

const Category = () => {
    return (
        <Box
            sx={{
                width: "100%",
                padding: "39px 74px",
                background: "#020817",
                boxSizing: "border-box",
            }}
        >
            <Box sx={{ textAlign: "center", mb: 5 }}>
                <Typography
                    variant="h1"
                    color="primary"
                    sx={{
                        fontSize: "45.6px",
                        fontFamily: 'Inter',
                        fontStyle: "normal",
                        fontWeight: "700",
                        lineHeight: "55px",
                        letterSpacing: "-0.05em",
                        color: "white",
                        mb: 2,
                    }}
                >
                    Shop by Category
                </Typography>
                <Typography
                    variant="subtitle1"
                    color="secondary"
                    sx={{
                        fontFamily: 'Inter',
                        fontStyle: "normal",
                        fontWeight: "500",
                        fontSize: "19px",
                        lineHeight: "23px",
                        color: "#94A3B8",
                    }}
                >
                    Explore our collection of premium footwear for every occasion
                </Typography>
            </Box>

            <Grid container spacing={2} justifyContent="center">
                {categoryData.map((category) => (
                    <Grid item key={category.id}>
                        <CategoryCard elevation={0} sx={{
                            position: "relative",
                            background: "linear-gradient(180deg, #1D283A 0%, #0A1221 100%)",
                            borderRadius: "6.7px"
                        }}>
                            <CategoryImage
                                component="img"
                                image={category.image}
                                alt={category.alt}
                                sx={{
                                    position: "absolute",
                                    m: 0,
                                    top: "25px",
                                    left: "70px",
                                    width: "285.72px",
                                    height: "380.65px",
                                }}
                            />
                            <CardContent
                                sx={{
                                    position: "absolute",
                                    bottom: 20,
                                    left: 0,
                                    padding: "0 22px",
                                }}
                            >
                                <Typography
                                    variant="h2"
                                    color="primary"
                                    sx={{
                                        fontFamily: 'Inter',
                                        fontStyle: "normal",
                                        fontWeight: 800,
                                        fontSize: "18.9848px",
                                        lineHeight: "23px",
                                        letterSpacing: "0.01em",
                                        color: "white"
                                    }}
                                >
                                    {category.title}
                                </Typography>
                                <Link
                                    component="button"
                                    underline="none"
                                    sx={{
                                        fontFamily: 'Inter',
                                        fontStyle: "normal",
                                        fontWeight: 500,
                                        fontSize: "13.2894px",
                                        lineHeight: "16px",
                                        color: "#94A3B8"
                                    }}
                                >
                                    Shop Collection
                                </Link>
                            </CardContent>
                        </CategoryCard>
                    </Grid>
                ))}
            </Grid>
        </Box>
    );
};

export default Category;
