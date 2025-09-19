// src/modules/lostAndFound/LostItemCard.js
import React from "react";
import { Card, CardContent, Typography, Button, CardMedia, Box } from "@mui/material";
import { claimItem } from "./lostAndFoundService";

const LostItemCard = ({ item, onClaimed }) => {
  const handleClaim = async () => {
    await claimItem(item._id, "user123"); // static user (later from auth)
    onClaimed();
  };

  return (
    <Card
      sx={{
        mb: 3,
        borderRadius: 3,
        boxShadow: 3,
        overflow: "hidden",
        maxWidth: 400,          // card width limit
        mx: "auto",             // center align
        transition: "0.3s",
        "&:hover": { boxShadow: 6 },
      }}
    >
      {item.imageUrl && (
  <CardMedia
    component="img"
    image={`http://localhost:5000${item.imageUrl}`}
    alt={item.itemName}
    sx={{
      height: 250,              // slightly larger view box
      objectFit: "contain",     // show the full image
      backgroundColor: "#f5f5f5", // fill empty space with neutral color
      p: 1,                     // padding inside so image doesn’t touch edges
    }}
  />
)}


      {/* 📄 Content */}
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {item.itemName}{" "}
          {item.type && (
            <Typography
              component="span"
              variant="subtitle2"
              color="text.secondary"
            >
              ({item.type})
            </Typography>
          )}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {item.category} | {item.date ? new Date(item.date).toLocaleDateString() : ""}
        </Typography>

        <Typography variant="body1" sx={{ my: 1 }}>
          {item.description}
        </Typography>

        <Typography variant="body2">📍 Location: {item.location}</Typography>

        {item.contactInfo && (
          <Typography variant="body2">📞 Contact: {item.contactInfo}</Typography>
        )}

        {/* ✅ Claim status */}
        <Box sx={{ mt: 2 }}>
          {item.status === "active" && (
            <Button
              variant="contained"
              size="small"
              sx={{ borderRadius: 2 }}
              onClick={handleClaim}
            >
              Claim
            </Button>
          )}
          {item.status === "claimed" && (
            <Typography color="primary" sx={{ mt: 1, fontWeight: "bold" }}>
              Claimed ✅
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  );
};

export default LostItemCard;
