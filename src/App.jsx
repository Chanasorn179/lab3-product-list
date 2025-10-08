import React, { useState } from "react";
import ProductList from "./components/ProductList";
import { products, categories } from "./data/products";

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
    alert(`เพิ่ม ${product.name} ในตะกร้าแล้ว!`);
  };

  const handleViewDetails = (product) => {
    alert(
      `ดูรายละเอียด: ${product.name}\nราคา: ฿${product.price}\nคำอธิบาย: ${product.description}`
    );
  };

  return (
    <div>
      <div
        style={{
          position: "fixed",
          top: "20px",
          right: "40px",
          background: "rgba(0, 123, 255, 0.9)",
          backdropFilter: "blur(6px)",
          color: "white",
          padding: "10px 20px",
          borderRadius: "25px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
          fontWeight: "600",
          zIndex: 1000,
        }}
      >
        🛒 ตะกร้า: {cart.length} ชิ้น
      </div>

      <ProductList
        products={products}
        categories={categories}
        onAddToCart={handleAddToCart}
        onViewDetails={handleViewDetails}
      />
    </div>
  );
}

export default App;
