import { useRouter } from "next/router";
import { CartContext } from "../context/cartContext";
import { useContext } from "react";
import styles from "../styles/product.module.css";

export default function GotoCartButton({ product }: any) {
  const { addToCart } = useContext(CartContext);
  const router = useRouter();

  const handleAdd = () => {
    addToCart(product);
    alert("✅ Added to Cart");
  };

  return (
    <div>
      <button
        className={styles.button}
        onClick={handleAdd}
        style={{
          padding: "10px 20px",
          background: "#0070f3",
          color: "white",
          borderRadius: "6px",
          marginRight: "10px",
          border: "none",
        }}
      >
        Add to Cart
      </button>
      <button
        onClick={() => router.push("/cart")}
        style={{
          padding: "10px 20px",
          background: "green",
          color: "white",
          borderRadius: "6px",
          border: "none",
        }}
      >
        Go to Cart
      </button>
    </div>
  );
}
