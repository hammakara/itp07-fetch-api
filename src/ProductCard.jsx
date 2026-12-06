
function ProductCard({pro}) {
  return (
    <div className="p-6 h-96 rounded-md shadow-sm border border-gray-300 transform transition-all hover:scale-105 duration-300 relative hover:shadow-xl">
      {/* <h1 className="line-clamp-1">{pro.title}</h1>, */}
      <img className="h-[80%] w-full" src={pro.image} alt="" />
      <div className=" flex justify-between items-center mt-8">
        <span className="text-sm text-red-500">${pro.price}</span>
        <button className="px-3 py-1 border border-blue-600 text-blue-600 rounded-sm hover:bg-blue-600 hover:text-white transition-colors duration-300">
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
