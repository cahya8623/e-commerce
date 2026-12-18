import { useNavigate } from "react-router";

export default function Cards({ data, }) {
  const navigate = useNavigate();

  function HandleProduct(product) {
    navigate(`/Productdetail/${product.id}`, { state: { product } });
  }
  return (
    <div className="cards">
      {data.map((data) => (
        <div
          key={crypto.randomUUID()}
          className="card"
          onClick={() => HandleProduct(data)}
        >
          <img src={data.images[0]} alt="product image" />
          <div className="text-product">
            <p className="title">{data.title}</p>
            <p className="price">${data.price}</p>
            {Array.from({ length: data.reviews[0].rating }, (_, index) => (
              <span key={index}>⭐</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
