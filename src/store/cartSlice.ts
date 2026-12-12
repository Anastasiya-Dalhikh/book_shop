import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Book } from '../types';

export interface CartItem {
  book: Book;
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const loadCartFromStorage = (): CartItem[] => {
  try {
    const saved = localStorage.getItem('bookshop_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const initialState: CartState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Book>) => {
      const existingItem = state.items.find((item) => item.book.key === action.payload.key);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({ book: action.payload, quantity: 1 });
      }
      localStorage.setItem('bookshop_cart', JSON.stringify(state.items));
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.book.key !== action.payload);
      localStorage.setItem('bookshop_cart', JSON.stringify(state.items));
    },
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.book.key === action.payload);
      if (item) item.quantity += 1;
      localStorage.setItem('bookshop_cart', JSON.stringify(state.items));
    },
    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const item = state.items.find((i) => i.book.key === action.payload);
      if (item && item.quantity > 1) {
        item.quantity -= 1;
        localStorage.setItem('bookshop_cart', JSON.stringify(state.items));
      }
    },
    clearCart: (state) => {
      state.items = [];
      localStorage.setItem('bookshop_cart', JSON.stringify(state.items));
    },
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;