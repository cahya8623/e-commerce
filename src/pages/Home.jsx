import { Navbar } from "../component/Navbar";
import Product from "../component/Product";
import Cart from "../component/Cart";
export default function Home() {
  return (
    <div className="container">
      <Navbar search={true} textSize="Small" />
      <div className="banner-main"></div>
      <Product />

      <Cart />
    </div>
  );
}
