// import Product from "../component/Product";

import { useEffect, useState } from "react";
import { Navbar } from "../component/Navbar";

export default function Checkout() {
  const [data, setData] = useState();
  console.log(data);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const url = `https://dummyjson.com/products/`;

        let response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setData(data.products);
      } catch (error) {
        console.error(error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="checkout">
      <Navbar />
      <div className="checkout"></div>
    </div>
  );
}
