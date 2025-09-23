import { useState, useEffect } from 'react';
import productsData from '../data/products.json';
import categoriesData from '../data/categories.json';

export interface Product {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  price: number;
  originalPrice?: number;
  image: string;
  description: string;
  condition: string;
  brand?: string;
  sizes: string[];
  inStock: boolean;
  tags: string[];
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  image: string;
  subcategories: Array<{
    name: string;
    slug: string;
  }>;
}

export const useData = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call delay
    const loadData = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 500));
        setProducts(productsData.products);
        setCategories(categoriesData.categories);
      } catch (error) {
        console.error('Error loading data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  return { products, categories, loading };
};