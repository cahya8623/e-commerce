import { useLocation, useParams } from "react-router";
import { Navbar } from "../component/Navbar";
import { useState } from "react";
import Cart from "../component/Cart";

export default function ProductDetail() {
  const [jumlah, SetJumlah] = useState(1);
  const { id } = useParams();
  const location = useLocation();

  const product = location.state?.product || null;

  console.log(product);
  if (!product) {
    return <p>Produk tidak ditemukan (ID: {id}).</p>;
  }

  function handleIncrement() {
    SetJumlah(jumlah + 1);
  }

  function handleDecrement() {
    if (jumlah < 1) return;
    SetJumlah(jumlah - 1);
  }
  return (
    <div className="Productdetail">
      <Navbar textSize="small" />
      <div className="checkout-card">
        <img src={product.images[0]} alt={product.title} />

        <div className="detail-card">
          <h2>{product.title}</h2>
          <p>Price : ${product.price}</p>
          <p>Category: {product.category.replace("-"," ").toUpperCase()}</p>
          <p>Rating: {product.reviews[0]?.rating ?? 0} ★</p>
          <p>{product.description}</p>
          {/* Button Counter */}
          <div className="button-counter">
            <div className="counter-wrapper">
              <label htmlFor="counterInput" className="counter-label">
                Items(s)
              </label>

              <div
                className="counter-group"
                onDoubleClick={(e) => e.preventDefault()}
              >
                <button
                  type="button"
                  id="decrementBtn"
                  className="counter-btn counter-btn--left"
                  aria-label="subtract"
                  onClick={handleDecrement}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="counter-icon"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 12h-15"
                    />
                  </svg>
                </button>

                <input
                  id=""
                  type="text"
                  className="input-menu"
                  value={jumlah}
                />

                <button
                  type="button"
                  id="incrementBtn"
                  className="counter-btn counter-btn--right"
                  aria-label="add"
                  onClick={handleIncrement}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="counter-icon"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 4.5v15m7.5-7.5h-15"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <button className="add-to-cart">Masukkan Keranjang</button>
          </div>
        </div>
      </div>

      <Cart />
    </div>
  );
}
