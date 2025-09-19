// src/modules/lostAndFound/LostAndFoundList.js
import React, { useEffect, useState } from "react";
import { Typography } from "@mui/material";
import LostItemCard from "./LostItemCard";
import { getAllItems } from "./lostAndFoundService";

const LostAndFoundList = () => {
  const [items, setItems] = useState([]);

  const loadItems = async () => {
    try {
      const data = await getAllItems();  // ✅ correct function
      setItems(data.items);              // ✅ extract items array
    } catch (error) {
      console.error("Failed to load items:", error);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  return (
    <>
      <Typography variant="h6" gutterBottom>
        Reported Items
      </Typography>
      {items.map((item) => (
        <LostItemCard key={item._id} item={item} onClaimed={loadItems} />
        // ✅ backend uses "_id", not "id"
      ))}
    </>
  );
};

export default LostAndFoundList;
