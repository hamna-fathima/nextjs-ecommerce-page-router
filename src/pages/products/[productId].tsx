
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import styles from "@/styles/product.module.css";
import GoToCartButton from "../../components/GoToCartButton";
import { ProductService } from "../../services/products-services";

export default function ProductDetails() {
  const router = useRouter();
  const { productId } = router.query;

  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    if (productId) {
      const id = Array.isArray(productId) ? productId[0] : productId;
      ProductService.getProductById(Number(id))
        .then((data) => setProduct(data))
        .catch((err) => console.error("Error fetching product:", err));
    }
  }, [productId]);

  if (!product) return <p>Loading product...</p>;

  return (
    <div className={styles.detail}>
      <img src={product.image} alt={product.title} width={250} />
      <div>
        <h2>{product.title}</h2>
        <p>{product.description}</p>
        <p className={styles.price}>₹ {product.price}</p>
        <GoToCartButton product={product} />
      </div>
    </div>
  );
}
