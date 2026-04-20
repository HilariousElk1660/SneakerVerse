import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import {
    Box,
    Button,
    Card,
    Chip,
    CardContent,
    IconButton,
    CardMedia,
    Container,
    Grid,
    Typography,
} from "@mui/material";
import { Link } from 'react-router-dom';
import { useCart } from "../../context/CartContext.jsx";
import { productData } from '../Products/ProductData.jsx'

const featured = productData.slice(0, 4);

const FeaturedProducts = () => {
    const { addItem } = useCart();

    return (
        <Box sx={{
            bgcolor: "#020817",
            py: 5
        }}>
            <Container maxWidth="lg">
                <Box sx={{
                    textAlign: "center",
                    mb: 5
                }}>
                    <Typography variant="h1" component="h1" sx={{
                        mb: 1,
                        fontFamily: 'Inter',
                        fontStyle: "normal",
                        fontWeight: "700",
                        fontSize: "46px",
                        lineHeight: "55px",
                        letterSpacing: "-0.05em",
                        color: "white"

                    }}>
                        Featured Products
                    </Typography>
                    <Typography variant="h2" sx={{
                        fontFamily: 'Inter',
                        fontStyle: "normal",
                        fontWeight: "500",
                        fontSize: "19px",
                        lineHeight: "23px",
                        letterSpacing: "-0.01em",
                        color: "#94A3B8"

                    }}>
                        Check out our latest arrivals and bestsellers
                    </Typography>
                </Box>
                <Grid container sx={{
                    gap: "16px 0",
                    mb: 5,
                    display: "flex",
                    justifyContent: "space-between"
                }}>
                    {featured.map((product) => (
                        <Grid
                            item
                            key={product.id}
                            sx={{
                                width: "calc(100% / 4)",
                                height: "445px",
                                padding: "5px",
                                borderRadius: "7px 7px 0 0",
                            }}
                        >
                            <Card
                                sx={{
                                    height: "100%",
                                    bgcolor: "transparent",
                                    border: "1px solid #94A3B8",
                                    boxShadow: 0,
                                    position: "relative",
                                }}
                            >
                                {product.isNew && (
                                    <Chip
                                        label="New"
                                        size="small"
                                        color="secondary"
                                        sx={{
                                            position: "absolute",
                                            top: 8,
                                            left: 8,
                                            fontSize: "0.75rem",
                                            fontWeight: "bold",
                                        }}
                                    />
                                )}

                                <Box
                                    sx={{
                                        bgcolor: "#f5f5f5",
                                        height: 307,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    {product.image && (
                                        <CardMedia
                                            component="img"
                                            image={product.image}
                                            alt={product.name}
                                            sx={{
                                                objectFit: "contain",
                                                maxHeight: "100%",
                                                width: "auto",
                                            }}
                                        />
                                    )}
                                    {product.outOfStock ? (
                                        <Button
                                            variant="contained"
                                            disabled
                                            sx={{
                                                position: "absolute",
                                                top: "50%",
                                                left: "50%",
                                                transform: "translate(-50%, -180%)",
                                                color: "#ffffff !important",
                                                backgroundColor: "#dd1d4a !important"
                                            }}
                                        >
                                            Out of Stock
                                        </Button>
                                    ) : null}
                                </Box>

                                <CardContent
                                    sx={{
                                        flexGrow: 1,
                                        p: 2,
                                        bgcolor: "#020817",
                                        position: "relative",
                                    }}
                                >
                                    <Typography
                                        variant="h3"
                                        component="h2"
                                        gutterBottom
                                        sx={{
                                            fontFamily: "Inter",
                                            fontWeight: 700,
                                            fontSize: "15px",
                                            lineHeight: "18px",
                                            color: "white",
                                            height: "36px",
                                        }}
                                    >
                                        {product.name}
                                    </Typography>
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                        gutterBottom
                                        sx={{
                                            mt: 0.5,
                                            mb: 1,
                                            fontFamily: "Inter",
                                            fontWeight: 700,
                                            fontSize: "13px",
                                            color: "#94A3B8",
                                        }}
                                    >
                                        {product.category || "General"}
                                    </Typography>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            mt: 1,
                                        }}
                                    >
                                        <Typography
                                            variant="h3"
                                            sx={{
                                                fontFamily: "Inter",
                                                fontWeight: 600,
                                                fontSize: "15px",
                                                color: "white",
                                            }}
                                        >
                                            {`R ${product.price}`}
                                        </Typography>

                                        <IconButton
                                            color="primary"
                                            onClick={() =>
                                                addItem({
                                                    id: product.id,
                                                    name: product.name,
                                                    price: product.price,
                                                    image: product.image,
                                                    quantity: 1,
                                                })
                                            }
                                            disabled={product.outOfStock} // Disable if out of stock
                                        >
                                            <ShoppingCartIcon sx={{ color: "white" }} />
                                        </IconButton>
                                    </Box>
                                </CardContent>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
                <Box sx={{ display: "flex", justifyContent: "center" }}>
                    <Button
                        variant="contained"
                        color="secondary"
                        sx={{
                            width: "172px",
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
                        <Link to='/all-products'>View All Products</Link>
                    </Button>
                </Box>
            </Container>
        </Box>
    );
};

export default FeaturedProducts;