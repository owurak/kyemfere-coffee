import { motion } from "framer-motion";
import { useState } from "react";
import { allMenuItems } from "../data/menuData";

export default function FeaturedMenu({ addToCart, removeFromCart, cart }) {
  const [category, setCategory] = useState("all");

  const filteredItems =
    category === "all"
      ? allMenuItems
      : allMenuItems.filter((item) => item.category === category);

  const categories = ["all", "coffee", "breakfast", "milkshakes", "meals", "treats"];

  return (
    <div style={{ padding: "60px 20px", textAlign: "center", background: "#111" }}>

      {/* TITLE */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        style={{ fontSize: "36px", marginBottom: "10px", color: "#fff" }}
      >
        Our Menu ☕
      </motion.h2>

      <p style={{ color: "#aaa", marginBottom: "30px" }}>
        Fresh coffee, breakfast & local favourites
      </p>

      {/* FILTER BUTTONS */}
      <div style={{ marginBottom: "35px" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              margin: "6px",
              padding: "10px 18px",
              borderRadius: "25px",
              border: "none",
              cursor: "pointer",
              background: category === cat ? "#d4a762" : "#222",
              color: category === cat ? "#111" : "#fff",
              fontWeight: "600",
              transition: "0.2s",
            }}
          >
            {cat.toUpperCase()}
          </button>
        ))}
      </div>

      {/* MENU GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "25px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {filteredItems.map((item) => {
          const qty = cart[item.id] || 0;

          return (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.03 }}
              style={{
                borderRadius: "18px",
                overflow: "hidden",
                background: "#1a1a1a",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "#fff",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
              }}
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "160px",
                  objectFit: "cover",
                }}
              />

              {/* DETAILS */}
              <div style={{ padding: "15px" }}>
                <h3 style={{ marginBottom: "5px" }}>{item.name}</h3>

                <p style={{ color: "#aaa", fontSize: "14px" }}>
                  Freshly prepared item
                </p>

                <p style={{ fontWeight: "bold", color: "#d4a762" }}>
                  ₵{item.price}
                </p>

                {/* CART BUTTON — add-only, no remove */}
                {qty === 0 ? (
                  <button
                    onClick={() =>
                      addToCart({
                        id: item.id,
                        name: item.name,
                        price: Number(item.price),
                        image: item.image,
                      })
                    }
                    style={{
                      marginTop: "10px",
                      width: "100%",
                      padding: "10px",
                      borderRadius: "10px",
                      border: "none",
                      background: "#d4a762",
                      color: "#1a1a1a",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    Add to Cart 🛒
                  </button>
                ) : (
                  <div
                    style={{
                      marginTop: "10px",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {/* minus button */}
                    <button
                      onClick={() =>
                        removeFromCart({ id: item.id })
                      }
                      style={{
                        padding: "10px 14px",
                        borderRadius: "10px",
                        border: "none",
                        background: "#2a2a2a",
                        color: "#f87171",
                        fontWeight: "bold",
                        cursor: "pointer",
                        fontSize: "18px",
                        lineHeight: 1,
                      }}
                    >
                      −
                    </button>

                    {/* quantity display */}
                    <div
                      style={{
                        flex: 1,
                        padding: "10px",
                        borderRadius: "10px",
                        background: "#2a2a2a",
                        color: "#d4a762",
                        fontWeight: "bold",
                        fontSize: "14px",
                        textAlign: "center",
                      }}
                    >
                      {qty} in cart
                    </div>

                    {/* plus button */}
                    <button
                      onClick={() =>
                        addToCart({
                          id: item.id,
                          name: item.name,
                          price: Number(item.price),
                          image: item.image,
                        })
                      }
                      style={{
                        padding: "10px 14px",
                        borderRadius: "10px",
                        border: "none",
                        background: "#d4a762",
                        color: "#1a1a1a",
                        fontWeight: "bold",
                        cursor: "pointer",
                        fontSize: "18px",
                        lineHeight: 1,
                      }}
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}