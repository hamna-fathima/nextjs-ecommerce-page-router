
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import styles from "../styles/home.module.css";
import Image from "next/image";


export default function Home() {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products?limit=6")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  console.log("Styles applied",styles)

  return (
    
    <div className={styles.home}>
  <section className={styles.hero}>
     
    <div className={styles.heroImage}>
     <Image
             src="/images/carousel.webp"       
             width={900}                      
             height={700}                
             alt="banner"
             style={{ maxWidth: "100%", height: "auto" }}
           />
    </div>
  </section>



      <section className={styles.recommended}>
        <h2>🛍️ Recommended Products</h2>
        <div className={styles.grid}>
          {products.map((p: any) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
