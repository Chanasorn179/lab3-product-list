import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import ProductCard from "./ProductCard";
import "./ProductList.css";

function ProductList({ products, categories, onAddToCart, onViewDetails }) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("none");

  const filteredProducts = useMemo(() => {
    let filtered =
      selectedCategory === "all"
        ? products
        : products.filter((p) => p.category === selectedCategory);

    if (searchQuery.trim() !== "") {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === "price") filtered.sort((a, b) => a.price - b.price);
    else if (sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "name")
      filtered.sort((a, b) => a.name.localeCompare(b.name));

    return filtered;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="product-list-wrapper">
      <div className="product-list-container">
        <div className="header">
          <h1>🛍️ ร้านค้าออนไลน์</h1>
          <p>Lab 3.2 - Components & Props</p>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="🔍 ค้นหาสินค้า..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="none">-- เรียงลำดับ --</option>
            <option value="name">ชื่อสินค้า (A-Z)</option>
            <option value="price">ราคาน้อยไปมาก</option>
            <option value="rating">คะแนนสูงสุด</option>
          </select>
        </div>

        {/* Products */}
        <div className="products-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            ))
          ) : (
            <p style={{ textAlign: "center", gridColumn: "1 / -1" }}>
              ❌ ไม่พบสินค้าที่ค้นหา
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

ProductList.propTypes = {
  products: PropTypes.array.isRequired,
  categories: PropTypes.array.isRequired,
  onAddToCart: PropTypes.func.isRequired,
  onViewDetails: PropTypes.func.isRequired,
};

export default ProductList;
