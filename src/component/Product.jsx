import Cards from "./Cards";
import "./Product.css";
import { useEffect, useMemo, useRef, useState } from "react";
export default function Product({UseCategory,hadleCategory}) {
  const [data, setData] = useState([]);
  // const [category, setCategory] = useState(null);
  
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const lastScrollTopRef = useRef(0);
  const lastHeightRef = useRef(0);
  const LIMIT = 10;

  const MENU = {
    "Women's Fashion": [
      "womens-dresses",
      "womens-shoes",
      "womens-bags",
      "womens-watches",
      "womens-jewellery",
    ],
    "Men's Fashion": [
      "mens-shirts",
      "mens-shoes",
      "mens-watches",
      "sunglasses",
    ],
    "Beauty & Personal Care": ["beauty", "skin-care", "fragrances"],
    "Home & Living": ["furniture", "home-decoration", "kitchen-accessories"],
    "Electronics & Gadgets": [
      "smartphones",
      "laptops",
      "tablets",
      "mobile-accessories",
    ],
    Automotive: ["vehicle", "motorcycle"],
    Groceries: ["groceries"],
    Sports: ["sports-accessories"],
  };

  function categoryBtn(name) {
    UseCategory(name);
    setPage(1);
  
  }

  useEffect(() => {
    if (isLoading) return;

    const fetchData = async () => {
      try {
        setIsLoading(true);

        let response = await fetch(`https://dummyjson.com/products?limit=0`);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const res = await response.json();
        setData(res.products);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    if (!hadleCategory) return data;
    const subCategories = MENU[hadleCategory ] ?? [];
    return data.filter((p) => subCategories.includes(p.category));
  }, [data, hadleCategory]);

  const visibleProducts = filteredProducts.slice(0, page * LIMIT);
  const hasMore = visibleProducts.length < filteredProducts.length;
  useEffect(() => {
    const handleScroll = () => {
      const currentTop = document.documentElement.scrollTop;
      const isDown = currentTop > lastScrollTopRef.current;
      lastScrollTopRef.current = Math.max(0, currentTop);

      if (!isDown || isLoading || !hasMore) return;

      const { scrollHeight } = document.documentElement;
      const nearBottom =
        currentTop + window.innerHeight + 1 >= scrollHeight - 500;

      if (nearBottom && scrollHeight !== lastHeightRef.current) {
        lastHeightRef.current = scrollHeight;
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLoading, hasMore]);

  
  return (
    <div className="card-container" id="category">
      <div className="category-list" >
        <button  className="catergory-btn" onClick={() => categoryBtn(null)}>
          All
        </button>
        {Object.keys(MENU).map((name) => (
          <button
            key={name}
            className="catergory-btn"
            onClick={() => categoryBtn(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <Cards data={visibleProducts} />
      {isLoading && <div className="loader"></div>}
    </div>
  );
}
