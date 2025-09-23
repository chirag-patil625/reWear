import React, { createContext, useContext, useReducer, ReactNode } from 'react';

export interface Product {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  image: string;
  images?: string[];
  description: string;
  condition: string;
  brand?: string;
  sizes: string[];
  inStock: boolean;
  tags: string[];
  featured?: boolean;
}

export interface CartItem {
  product: Product;
  size: string;
  quantity: number;
}

export interface Filters {
  subcategory?: string;
  priceRange?: [number, number];
  condition?: string;
  brand?: string;
  search?: string;
}

interface AppState {
  cart: CartItem[];
  filters: Filters;
  likedItems: Product[]; // Change likedItems to store Product objects
}

type AppAction = 
  | { type: 'ADD_TO_CART'; payload: { product: Product; size: string } }
  | { type: 'REMOVE_FROM_CART'; payload: { productId: number; size: string } }
  | { type: 'UPDATE_CART_QUANTITY'; payload: { productId: number; size: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'SET_FILTER'; payload: { key: keyof Filters; value: any } }
  | { type: 'CLEAR_FILTERS' }
  | { type: 'TOGGLE_LIKE'; payload: Product } // Action for liking/unliking a product
  | { type: 'NAVIGATE_TO_LIKED' }; // Action for navigation (if needed)

const initialState: AppState = {
  cart: [],
  filters: {},
  likedItems: [], // Initialize likedItems as an empty array
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(
        item => item.product.id === action.payload.product.id && item.size === action.payload.size
      );
      
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.product.id === action.payload.product.id && item.size === action.payload.size
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        };
      }
      
      return {
        ...state,
        cart: [...state.cart, { product: action.payload.product, size: action.payload.size, quantity: 1 }]
      };

    case 'REMOVE_FROM_CART': {
      const { productId, size } = action.payload;
      console.log('Reducer - Removing from cart:', productId, size); // Debugging log
      return {
        ...state,
        cart: state.cart.filter(
          (item) => item.product.id !== productId || item.size !== size
        ), // Remove the product with the matching ID and size
      };
    }

    case 'UPDATE_CART_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.product.id === action.payload.productId && item.size === action.payload.size
            ? { ...item, quantity: action.payload.quantity }
            : item
        )
      };

    case 'CLEAR_CART':
      return { ...state, cart: [] };

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.payload.key]: action.payload.value }
      };

    case 'CLEAR_FILTERS':
      return { ...state, filters: {} };

    case 'TOGGLE_LIKE': {
      const product = action.payload;
      const isLiked = state.likedItems.some((item) => item.id === product.id);
      return {
        ...state,
        likedItems: isLiked
          ? state.likedItems.filter((item) => item.id !== product.id) // Remove if already liked
          : [...state.likedItems, product], // Add if not liked
      };
    }
    case 'NAVIGATE_TO_LIKED':
      // Handle navigation to the liked section (implementation depends on routing setup)
      return state;

    default:
      return state;
  }
};

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};