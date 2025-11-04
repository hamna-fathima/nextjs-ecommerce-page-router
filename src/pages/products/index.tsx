
import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard";
import styles from "@/styles/product.module.css";

export default function ProductList() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className={styles.container}>
      {products.map((p: any) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

// import { useState, useEffect } from "react";
// import ProductCard from "../../components/ProductCard";
// import styles from "@/styles/product.module.css";

// type Product = {
//   id: number;
//   title: string;
//   price: number;
//   description: string;
//   image: string;
//   category: string;
//   // add other fields if the API returns them
// };

// export default function ProductList() {
//   const [products, setProducts] = useState<Product[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await fetch("https://fakestoreapi.com/products");
//         if (!res.ok) {
//           throw new Error(`HTTP error! status: ${res.status}`);
//         }
//         const data: Product[] = await res.json();
//         setProducts(data);
//       } catch (err: any) {
//         console.error("Failed to fetch products:", err);
//         setError(err.message || "An unknown error occurred");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   if (loading) {
//     return <div className={styles.container}>Loading products…</div>;
//   }

//   if (error) {
//     return <div className={styles.container}>Error: {error}</div>;
//   }

//   return (
//     <div className={styles.container}>
//       {products.map((p) => (
//         <ProductCard key={p.id} product={p} />
//       ))}
//     </div>
//   );
// }
