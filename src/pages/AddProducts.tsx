import React, { useState, useEffect } from "react";
import data from "../data/products.json";

const AddProducts: React.FC = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    id: "",
    name: "",
    category: "",
    subcategory: "",
    price: "",
    originalPrice: "",
    image: "",
    description: "",
    condition: "New",
    brand: "",
    sizes: "",
    inStock: true,
    tags: "",
    featured: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem("products");
    setProducts(saved ? JSON.parse(saved) : data.products);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type, checked } = e.target;
    setNewProduct((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productToAdd = {
      ...newProduct,
      id: products.length + 1,
      price: Number(newProduct.price),
      originalPrice: Number(newProduct.originalPrice),
      sizes: newProduct.sizes.split(",").map((size) => size.trim()),
      tags: newProduct.tags.split(",").map((tag) => tag.trim()),
    };

    const updatedProducts = [...products, productToAdd];
    setProducts(updatedProducts);
    localStorage.setItem("products", JSON.stringify(updatedProducts));
    alert("✅ Product added successfully!");

    setNewProduct({
      id: "",
      name: "",
      category: "",
      subcategory: "",
      price: "",
      originalPrice: "",
      image: "",
      description: "",
      condition: "New",
      brand: "",
      sizes: "",
      inStock: true,
      tags: "",
      featured: false,
    });
  };

  const handleDownload = () => {
    const updatedJson = JSON.stringify({ products }, null, 2);
    const blob = new Blob([updatedJson], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "updated_products.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛒 Add New Product</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
        <input name="name" placeholder="Product Name" onChange={handleChange} value={newProduct.name} required />
        <input name="category" placeholder="Category" onChange={handleChange} value={newProduct.category} required />
        <input name="subcategory" placeholder="Subcategory" onChange={handleChange} value={newProduct.subcategory} />
        <input name="price" type="number" placeholder="Price" onChange={handleChange} value={newProduct.price} />
        <input name="originalPrice" type="number" placeholder="Original Price" onChange={handleChange} value={newProduct.originalPrice} />
        <input name="image" placeholder="Image URL" onChange={handleChange} value={newProduct.image} />
        <textarea name="description" placeholder="Description" onChange={handleChange} value={newProduct.description}></textarea>
        <input name="brand" placeholder="Brand" onChange={handleChange} value={newProduct.brand} />
        <input name="sizes" placeholder="Sizes (comma separated)" onChange={handleChange} value={newProduct.sizes} />
        <input name="tags" placeholder="Tags (comma separated)" onChange={handleChange} value={newProduct.tags} />
        <label>
          <input type="checkbox" name="featured" checked={newProduct.featured} onChange={handleChange} /> Featured Product
        </label>
        <button type="submit">Add Product</button>
      </form>

      <button onClick={handleDownload}>⬇️ Download Updated JSON</button>

      <h3 style={{ marginTop: "30px" }}>🧾 Current Products</h3>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> — ₹{p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AddProducts;
