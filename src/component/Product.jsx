import Cards from "./Cards";
import "./Product.css";
import { useEffect, useRef, useState } from "react";
export default function Product() {
  const [data, setData] = useState([]);
  const [category, setCategory] = useState("All");
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [totalProducts, setTotalProducts] = useState(0);
  const lastScrollTopRef = useRef(0);
  const lastHeightRef = useRef(0);
  const LIMIT = 10;

  console.log("data = ", data);

  function categoryBtn(e) {
    setCategory(e.target.textContent);
    setData([]);
    setPage(1);
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentTop = document.documentElement.scrollTop;
      const isDown = currentTop > lastScrollTopRef.current;
      lastScrollTopRef.current = Math.max(0, currentTop);

      if (!isDown || isLoading) return;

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
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;
    const skip = (page - 1) * LIMIT;
    const fetchData = async () => {
      try {
        setIsLoading(true);

        const url =
          category === "All"
            ? `https://dummyjson.com/products/?limit=${LIMIT}&skip=${skip}`
            : `https://dummyjson.com/products/category/${category}/?limit=${LIMIT}&skip=${skip}`;

        console.log("URL ", url);
        let response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        setData((prevItems) => [...prevItems, ...data.products]);
        setTotalProducts(data.total);
        console.log(data);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [page, category]);

  return (
    <div className="card-container">
      <div className="category-list">
        <button className="catergory-btn" onClick={categoryBtn}>
          All
        </button>
        <button className="catergory-btn" onClick={categoryBtn}>
          Beauty
        </button>
        <button className="catergory-btn" onClick={categoryBtn}>
          fragrances
        </button>
        <button className="catergory-btn" onClick={categoryBtn}>
          furniture
        </button>
        <button className="catergory-btn" onClick={categoryBtn}>
          groceries
        </button>
        <button className="catergory-btn" onClick={categoryBtn}>
          motorcycle
        </button>
        <button className="catergory-btn" onClick={categoryBtn}>
          laptops
        </button>
      </div>

      <Cards data={data} totalProduct={totalProducts} />
      {isLoading && <div className="loader"></div>}
    </div>
  );
}
