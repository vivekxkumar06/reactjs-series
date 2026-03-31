import React from "react";
import ReactDOM from "react-dom/client";
// defult export
import Navbar from "./components/Navbar";
// name export
import { ProductCard } from "./components/ProductCard";

// const Product = ({ product = {} }) => {
//   const { image, title, price, rating } = product;

//   return (
//     <div className="product">
//       <img src={image} />
//       <h1>{title}</h1>
//       <p>{rating?.rate} ratings</p>
//       <p>price: {price}</p>
//     </div>
//   );
// };

const App = () => {
  return (
    <div>
      <Navbar />
      <ProductCard />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
