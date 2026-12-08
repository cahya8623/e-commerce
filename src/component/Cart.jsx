import { Link } from "react-router";
import logo from "../assets/shopping-bag.png";

export default function Cart() {
  return (
    <Link to="./Checkout">
      <div className="cart-main">
        <img src={logo} alt="cart-logo" />
        <p>🛒</p>
      </div>
    </Link>
  );
}
