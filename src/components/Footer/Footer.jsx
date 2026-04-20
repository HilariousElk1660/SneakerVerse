import {
    Box,
    Button,
    Container,
    Divider,
    Grid,
    Link,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { faFacebookF } from '@fortawesome/free-brands-svg-icons';
import React from "react";
import "/home/user/sneaker-verse/src/components/Footer/Footer.css";

library.add(faFacebookF)

const Footer = ({ page }) => {
    const styles = {
        home: { margin: '0px' },
        shop: { marginLeft: '282px', padding: "16px" },
    }

    const shopLinks = [
        { title: "All Products", href: "/all-products" },
        { title: "Men", href: "#" },
        { title: "Women", href: "#" },
        { title: "Kids", href: "#" },
        { title: "New Arrivals", href: "#" },
    ];

    const supportLinks = [
        { title: "Contact Us", href: "#" },
        { title: "FAQs", href: "#" },
        { title: "Shipping & Returns", href: "#" },
        { title: "Size Guide", href: "#" },
    ];

    const companyLinks = [
        { title: "About Us", href: "#" },
        { title: "Terms & Conditions", href: "#" },
    ];

    const paymentMethods = ["Visa", "Mastercard", "PayPal"];

    return (
        <Box style={styles[page]} sx={{
            background: "linear-gradient(85.58deg, #0D1425 -13.1%, #314B8B 171.06%)",
            py: 5
        }}>
            <Container maxWidth="lg">
                <Grid container sx={{
                    display: "flex",
                    justifyContent: "space-between"
                }} >
                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant="h1" gutterBottom sx={{
                            color: "white",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "15px",
                            lineHeight: "18px"
                        }}>
                            Shop
                        </Typography>
                        <Stack spacing={1}>
                            {shopLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.href}
                                    underline="none"
                                    sx={{
                                        color: "#94A3B8",
                                        fontFamily: 'Inter',
                                        fontStyle: "normal",
                                        fontWeight: "500",
                                        fontSize: "13px",
                                        lineHeight: "16px"
                                    }}
                                >
                                    {link.title}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant="h1" gutterBottom sx={{
                            color: "white",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "15px",
                            lineHeight: "18px"
                        }}>
                            Support
                        </Typography>
                        <Stack spacing={1}>
                            {supportLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.href}
                                    underline="none"
                                    sx={{
                                        color: "#94A3B8",
                                        fontFamily: 'Inter',
                                        fontStyle: "normal",
                                        fontWeight: "500",
                                        fontSize: "13px",
                                        lineHeight: "16px"
                                    }}
                                >
                                    {link.title}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant="h1" gutterBottom sx={{

                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "15px",
                            lineHeight: "18px",
                            color: "white"
                        }}>
                            Company
                        </Typography>
                        <Stack spacing={1}>
                            {companyLinks.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.href}
                                    underline="none"
                                    sx={{
                                        color: "#94A3B8",
                                        fontFamily: 'Inter',
                                        fontStyle: "normal",
                                        fontWeight: "500",
                                        fontSize: "13px",
                                        lineHeight: "16px"
                                    }}
                                >
                                    {link.title}
                                </Link>
                            ))}
                        </Stack>
                    </Grid>

                    <Grid item xs={12} sm={6} md={2}>
                        <Typography variant="h1" gutterBottom sx={{
                            color: "white",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "15px",
                            lineHeight: "18px"
                        }}>
                            Connect
                        </Typography>
                        <Box mt={1} sx={{
                            color: "#94A3B8",
                            paddingBottom: "16.95px"
                        }}>
                            <FontAwesomeIcon icon={['fab', 'facebook-f']} />
                            <FontAwesomeIcon icon={['fab', 'facebook-f']} />
                            <FontAwesomeIcon icon={['fab', 'facebook-f']} />
                        </Box>
                        <Typography variant="h1" gutterBottom sx={{
                            color: "white",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "600",
                            fontSize: "15px",
                            lineHeight: "18px",
                            marginBottom: "14.2px"
                        }}>
                            Newsletter
                        </Typography>
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{
                                color: "#94A3B8",
                                fontFamily: 'Inter',
                                fontStyle: "normal",
                                fontWeight: "500",
                                fontSize: "13px",
                                marginBottom: "9.43px",
                                lineHeight: "16px"
                            }}
                        >
                            Subscribe to get special offers and updates.
                        </Typography>
                        <Stack direction="row" sx={{
                            height: "34px"
                        }}>
                            <TextField
                                placeholder="Your email"
                                type="email"
                                variant="outlined"
                                size="small"
                                sx={{
                                    width: "235px",
                                    height: "100%",
                                    background: "#020817",
                                    border: "0.941792px solid #1E293B",
                                    borderRadius: "6.59254px"
                                }}
                            />
                            <Button
                                variant="contained"
                                sx={{
                                    height: "34px",
                                    width: "57px",
                                    background: "#DD1D4A",
                                    color: "white",
                                    borderRadius: "5.65px",
                                    ml: 1,
                                    fontFamily: 'Inter',
                                    fontStyle: "normal",
                                    fontWeight: "600",
                                    fontSize: "13.1851px",
                                    lineHeight: "16px"
                                }}
                            >
                                Join
                            </Button>
                        </Stack>
                    </Grid>
                </Grid>

                <Divider sx={{
                    my: 3,
                    background: "#314B8B"
                }} />

                <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="subtitle1" sx={{
                        color: "white",
                        fontFamily: 'Inter',
                        fontStyle: "normal",
                        fontWeight: "500",
                        fontSize: "13px",
                        lineHeight: "16px",
                    }}>
                        © 2025 Sneaker Verse. All rights reserved.
                    </Typography>
                    <Box display="flex" alignItems="center">
                        <Typography variant="body2" mr={1} sx={{
                            color: "#94A3B8",
                            fontFamily: 'Inter',
                            fontStyle: "normal",
                            fontWeight: "400",
                            fontSize: "13px",
                            lineHeight: "16px",
                        }}>
                            We accept:
                        </Typography>
                        <Stack direction="row" spacing={2}>
                            {paymentMethods.map((method, index) => (
                                <Typography key={index} variant="subtitle1" sx={{
                                    color: "white",
                                    fontFamily: 'Inter',
                                    fontStyle: "normal",
                                    fontWeight: "500",
                                    fontSize: "13px",
                                    lineHeight: "16px",
                                }}>
                                    {method}
                                </Typography>
                            ))}
                        </Stack>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
};

export default Footer;