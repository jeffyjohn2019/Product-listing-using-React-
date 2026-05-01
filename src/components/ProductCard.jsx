export default function ProductCard({ product }) {
  const handleAddToCart = () => {
    console.log(`Added to cart: ${product.name}`);
  };
  const handleBuyNow = () => {
    console.log(`Buy now: ${product.name}`);
  };
  return (
    <div className="product-card">
      {/* Image Center */}
      <div className="product-img-container">
        <img src={product.image} alt={product.name} className="product-img" />
      </div>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>
          <b>Price:</b> ₹{product.price}
        </p>

        <p>
          <b>Category:</b> {product.category}
        </p>

        <p className="rating">
          <b>Rating:</b> <span className="star">⭐</span> {product.rating}
        </p>
        <div style={{display:"flex", gap: 20}}>
            <button className="btn" onClick={handleAddToCart}>
                Add to Cart
            </button>
            <button className="btn btn-dark" style={{color: "white", background: "black"}} onClick={handleBuyNow}>
                Buy Now
            </button>
        </div>
        
      </div>
    </div>
  );
}