import { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

function Admin() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  // ✅ Admin check
  useEffect(() => {
    const username = localStorage.getItem("username");
    if (username !== "admin") {
      alert("Admin only");
      navigate("/login");
    }
  }, [navigate]);

  // ✅ Load products from API (NO localStorage)
  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  // ✅ Delete only from UI state
  const handleDelete = (id) => {
    const updated = products.filter((p) => p.id !== id);
    setProducts(updated);
  };

  return (
    <>
      <Header />

      <main style={{ paddingTop: "100px" }}>
        <h2 style={{ textAlign: "center" }}>Admin Panel</h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
            marginTop: "20px",
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                width: "220px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                textAlign: "center",
              }}
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                style={{ width: "100%", height: "150px", objectFit: "cover" }}
              />

              <h3>{p.title}</h3>
              <p>₹{p.price}</p>

              <button
                onClick={() => handleDelete(p.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  padding: "8px 15px",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default Admin;
