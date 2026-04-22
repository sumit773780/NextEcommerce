import { createSlice } from "@reduxjs/toolkit";

const getInitialWishlist = () => {
  if (typeof window !== "undefined") {
    const savedWishlist = localStorage.getItem("wishlist");
    return savedWishlist ? JSON.parse(savedWishlist) : [];
  }
  return [];
};

const initialState = {
  wishlistItems: getInitialWishlist(),
};


const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    addToWishlist: (state, action) => {
      const item = action.payload;

      const exists = state.wishlistItems.find(
        (i) => i.id === item.id
      );

      if (!exists) {
        state.wishlistItems.push(item);
      }
    },

    removeFromWishlist: (state, action) => {
      state.wishlistItems = state.wishlistItems.filter(
        (i) => i.id !== action.payload
      );
    },
  },
});

export const { addToWishlist, removeFromWishlist } =
  wishlistSlice.actions;

  // Global Navigation (Header) mein item count dikhane ke liye selector
export const selectWishlistCount = (state) =>
  state.wishlist.wishlistItems.length;

export default wishlistSlice.reducer;