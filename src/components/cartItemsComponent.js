import React from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Box,
  Divider,
  List,
  ListItem,
  ListItemText,
  Radio,
  RadioGroup,
  FormControlLabel,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useDispatch } from "react-redux";
import { removeFromCart } from "../features/cartSlice";
import { useNavigate } from "react-router-dom";

const CartItemsComponent = ({ cartItems = [] }) => {
  const dispatch = useDispatch();

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0);
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + tax;

  const paymentOptions = [
    { id: "cod", label: "Cash on Delivery", desc: "Pay when you receive" },
    { id: "card", label: "Credit/Debit Card", desc: "Visa, Mastercard, etc." },
    { id: "upi", label: "UPI (Google Pay, PhonePe)", desc: "Instant payment" },
    { id: "wallet", label: "Wallet (Paytm, Amazon Pay)", desc: "Quick checkout" },
  ];

  const [selectedPayment, setSelectedPayment] = React.useState("cod");
  const navigate = useNavigate();
  
  const handleContinueShopping = () => {
    navigate('/products'); //navigate to products page
  }

  const handlePayment = () => {
    if (total === 0) {
      alert("Cart is empty!");
      return;
    }
    alert(`Payment Success!\nMethod: ${paymentOptions.find(opt => opt.id === selectedPayment).label}\nTotal: ₹${total.toFixed(2)}`);
    // Here you would dispatch clearCart() or navigate to order confirmation
  };

  if (cartItems.length === 0) {
    return (
      <Paper sx={{ p: 4, textAlign: "center", maxWidth: 400, mx: "auto", mt: 4 }}>
        <Typography variant="h6" color="text.secondary">
          Your cart is empty
        </Typography>
        <Button variant="outlined" sx={{ mt: 2 }} onClick={handleContinueShopping}>
          Continue Shopping
        </Button>
      </Paper>
    );
  }

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", p: 2 }}>
      <Typography variant="h5" gutterBottom>
        Shopping Cart
      </Typography>
      
      <List>
        {cartItems.map((item) => (
          <ListItem key={item.id} divider>
            <Card sx={{ width: "100%", display: "flex" }}>
              <CardMedia
                component="img"
                sx={{ width: 100, height: 100, objectFit: "cover" }}
                image={item.image}
                alt={item.name}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography variant="h6">{item.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  ₹{item.price} x {item.qty}
                </Typography>
                <Typography variant="subtitle1" sx={{ fontWeight: "bold" }}>
                  ₹{(item.price * item.qty).toFixed(2)}
                </Typography>
              </CardContent>
              <Button
                variant="outlined"
                startIcon={<DeleteIcon />}
                onClick={() => handleRemove(item.id)}
                sx={{ alignSelf: "flex-start", mt: 1 }}
              >
                Remove
              </Button>
            </Card>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="h6">Subtotal:</Typography>
        <Typography variant="h6">₹{subtotal.toFixed(2)}</Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <Typography variant="body1">Tax (18%):</Typography>
        <Typography variant="body1">₹{tax.toFixed(2)}</Typography>
      </Box>
      <Divider />
      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2, mb: 3 }}>
        <Typography variant="h5">Total:</Typography>
        <Typography variant="h5">₹{total.toFixed(2)}</Typography>
      </Box>

      <Typography variant="h6" gutterBottom sx={{ mb: 2 }}>
        Payment Method
      </Typography>
      <RadioGroup value={selectedPayment} onChange={(e) => setSelectedPayment(e.target.value)}>
        {paymentOptions.map((option) => (
          <FormControlLabel
            key={option.id}
            value={option.id}
            control={<Radio />}
            label={
              <Box>
                <Typography variant="body1">{option.label}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {option.desc}
                </Typography>
              </Box>
            }
          />
        ))}
      </RadioGroup>

      <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
        <Button variant="outlined" onClick={handleContinueShopping} fullWidth>
          Continue Shopping
        </Button>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handlePayment}
        >
          Place Order
        </Button>
      </Box>
    </Box>
  );
};

export default CartItemsComponent;
