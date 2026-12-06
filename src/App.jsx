import { useEffect, useState } from "react";
import Loader from "./Loader";
import Error from "./Error";
import ProductCard from "./ProductCard";

function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.log(err);
      setError("Server Error!");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  if (error) return <Error error={error} />;
  if (loading) return <Loader />;
  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mt-5">
      {products.length > 0 ? (
        products.map((pro) => (
         <ProductCard pro={pro} key={pro.id}/>
        ))
      ) : (
        <div className="flex items-center justify-center h-screen">
          <h1 className="text-center text-red-400 text-xl">No Data!</h1>
        </div>
      )}
    </div>
  );
}

export default App;
