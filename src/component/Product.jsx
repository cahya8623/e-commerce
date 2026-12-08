import Cards from "./Cards";
import "./Product.css";
import { useEffect, useState } from "react";
export default function Product() {
  const [data, setData] = useState([]);
  const [startIndex, setStartIndex] = useState(0);
  const [endIndex, setEndIndex] = useState(8);
  const [pageNumber, setPageNumber] = useState(1);
  const [category, setCategory] = useState("All");



  function categoryBtn(e) {
    setCategory(e.target.textContent);
    setPageNumber(1);
    setStartIndex(0);
    setEndIndex(8)
  }

  function Prev() {
    if (pageNumber <= 1) return;
    setStartIndex(startIndex - 5);
    setEndIndex(endIndex - 5);
    setPageNumber(pageNumber - 1);
  }
  function Next() {
    if (pageNumber > data.length || endIndex >= data.length) return;
    setStartIndex(startIndex + 5);
    setEndIndex(endIndex + 5);
    setPageNumber(pageNumber + 1);
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const url =
          category === "All"
            ? "https://dummyjson.com/products"
            : `https://dummyjson.com/products/category/${category}`;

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
  }, [category]);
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
      </div>

      <Cards data={data} start={startIndex} end={endIndex}/>

      <div className="buttons">
        <button id="prev" onClick={Prev}>
          Prev
        </button>
        <p>{pageNumber}</p>
        <button id="next" onClick={Next}>
          Next
        </button>
      </div>
    </div>
  );
}
