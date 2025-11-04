
import Link from "next/link";
import styles from "@/styles/product.module.css";
import { useContext } from "react";
import { CartContext } from "../context/cartContext";

export default function ProductCard({ product }: any) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className={styles.card}>
      <Link href={`/products/${product.id}`} className={styles.imageLink}>
        <img src={product.image} alt={product.title} width={150} height={150} />
      </Link>

      <h3>{product.title}</h3>
      <p className={styles.price}>₹ {product.price}</p>

      <button
        className={styles.addButton}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </div>
  );
}

