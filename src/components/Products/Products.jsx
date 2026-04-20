import React from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Grid,
  IconButton,
  Typography,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FilterSelect from "../Featured/FilterSelection.jsx";
import { useCart } from "../../context/CartContext.jsx";
import { productData } from './ProductData.jsx';

const Products = () => {
  const [products, setProducts] = React.useState(productData);
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState(null);
  const { addItem } = useCart();

  return (
    <Box sx={{ marginLeft: "282px", p: 2, bgcolor: "#020817" }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          margin: "8px 0",
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontFamily: "Inter",
            fontWeight: 700,
            fontSize: "15px",
            color: "#94A3B8",
          }}
        >
          {products.length} products
        </Typography>
        <FilterSelect />
      </Box>

      <Grid container sx={{ gap: "16px 0" }}>
        {products.map((product) => (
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
    </Box>
  );
};

export default Products;
