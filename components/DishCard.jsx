
function DishCard({ food, addToCart }) {

  return (
    <div className="food-card">

      <div className="food-image">

        <img src={food.image} alt={food.name} />

        {food.popular && (
          <span className="popular">Popular</span>
        )}

        {food.soldOut && (
          <span className="sold-out">Sold Out</span>
        )}

      </div>

      <div className="food-info">

        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <h3 className="price">
          {food.price.toLocaleString()} ៛
        </h3>

        <button
          onClick={() => addToCart(food)}
          disabled={food.soldOut}
        >
          {food.soldOut ? "Unavailable" : "Add to Cart"}
        </button>

      </div>

    </div>
  );
}

export default DishCard;
