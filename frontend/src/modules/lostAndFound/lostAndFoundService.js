import axios from 'axios';

const API_URL = 'http://localhost:5000/api/lost';

// Get all items
export const getAllItems = async (params) => {
  const res = await axios.get(API_URL, { params });
  return res.data;
};

// Report item (with optional image)
export async function reportItem(formData) {
  const response = await fetch("http://localhost:5000/api/lost/with-image", {
    method: "POST",
    body: formData
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error("Error response:", errorText); // 🟢 add this
    throw new Error("Error reporting item");
  }

  return await response.json();
}


// Claim an item
export const claimItem = async (id, userId) => {
  const res = await axios.put(`${API_URL}/${id}/claim`, { userId });
  return res.data;
};
