
import "../styles/globals.css";


import { CartProvider } from "../context/cartContext";
import { AppProps } from "next/app";
import Header from "../components/Navigation";
import Footer from "@/components/Footer";


function App({ Component, pageProps }:AppProps) {
  return (
    <CartProvider>
      <Header/>
      <Component {...pageProps} />
      <Footer/>
    </CartProvider>
  );
}

export default App;
