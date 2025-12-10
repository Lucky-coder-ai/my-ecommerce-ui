// components/cardcomponent.jsx
import React, { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Skeleton from "@mui/material/Skeleton";

const ProductCard = ({ product, addtoCart }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <Card>
      {!loaded && (
        <Skeleton variant="rectangular" width="100%" height={140} />
      )}
      <CardMedia
        component="img"
        height="140"
        image={product.image}
        alt={product.name}
        onLoad={() => setLoaded(true)}
        style={loaded ? {} : { display: "none" }}
      />
      <CardContent>
        <Typography variant="h5">{product.name}</Typography>
        <Typography>${product.price}</Typography>
        <Button
          variant="contained"
          onClick={() => addtoCart(product)}   // ✅ call the prop
        >
          Add to Cart
        </Button>
      </CardContent>
    </Card>
  );
};

const CardComponent = ({ products = [], addtoCart }) => {
  return (
    <div>
      {products && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "16px",
            marginTop: "16px",
          }}
        >
          {products.map((p) => (
            <ProductCard key={p.id} product={p} addtoCart={addtoCart} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CardComponent;
