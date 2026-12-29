
import { useState } from "react";
import DishCard from "./components/DishCard";
import "./App.css";

function App() {

  // 1. Food data
  const foods = [
    {
      id: 1,
      name: "Fried Rice",
      description: "Fried rice with vegetables and egg.",
      price: 6000,
      category: "Rice",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5QRjF57ry-JUWJRPmbnIG3fMJeQDrzUmac0AdFJ_l8g&s=10",
      popular: true
    },
    {
      id: 2,
      name: "Kuy Teav",
      description: "Traditional Khmer noodle soup.",
      price: 7000,
      category: "Noodles",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTFCey9zvr0VpWZJBnz52s87GlHQpzNPQSlOG9qz2MMew&s=10",
      popular: true
    },
    {
      id: 3,
      name: "Lok Lak",
      description: "Stir-fried beef with fresh vegetables.",
      price: 9000,
      category: "Rice",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWUV-5Om9knyQ1V_54q0WCsVTutsBojpY6_skB8fo7NQ&s=10"
    },
    {
      id: 4,
      name: "Fish Amok",
      description: "Khmer steamed coconut fish curry.",
      price: 10000,
      category: "Rice",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSr_j88LMxehu_Q4uSODz4ICi_Gj4FLXqnCaSR_qfd8dQ&s=10",
      soldOut: true
    },
    {
      id: 5,
      name: "Num Banh Chok",
      description: "Khmer noodles with fish gravy.",
      price: 5000,
      category: "Noodles",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP1NtswQyZPhWnsMlObe7P9KlCiA9p52QDK7Fdv2ysjw&s=10"
    },
    {
      id: 6,
      name: "Iced Coffee",
      description: "Fresh coffee served with ice.",
      price: 4000,
      category: "Drinks",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2ssGujijbFS5MWfol7c6fi0mga-dUch6G-O98TyhrTg&s=10"
    }
  ];


  // 2. States
  const [category, setCategory] = useState("All");

  const [cart, setCart] = useState([]);

  const [showCart, setShowCart] = useState(false);


  // 3. Filter categories
  let showFoods = foods;

  if (category !== "All") {

    showFoods = foods.filter(function(food) {

      return food.category === category;

    });

  }


  // 4. Add to cart
  function addToCart(food) {

    let newCart = [...cart];

    let found = false;

    for (let i = 0; i < newCart.length; i++) {

      if (newCart[i].id === food.id) {

        newCart[i].quantity = newCart[i].quantity + 1;

        found = true;

      }

    }

    if (found === false) {

      newCart.push({
        ...food,
        quantity: 1
      });

    }

    setCart(newCart);

  }


  // 5. Increase quantity
  function increase(id) {

    let newCart = [...cart];

    for (let i = 0; i < newCart.length; i++) {

      if (newCart[i].id === id) {

        newCart[i].quantity++;

      }

    }

    setCart(newCart);

  }


  // 6. Decrease quantity
  function decrease(id) {

    let newCart = [...cart];

    for (let i = 0; i < newCart.length; i++) {

      if (newCart[i].id === id) {

        newCart[i].quantity--;

      }

    }

    newCart = newCart.filter(function(food) {

      return food.quantity > 0;

    });

    setCart(newCart);

  }


  // 7. Calculate total quantity
  let totalQuantity = 0;

  for (let i = 0; i < cart.length; i++) {

    totalQuantity = totalQuantity + cart[i].quantity;

  }


  // 8. Calculate total price
  let totalPrice = 0;

  for (let i = 0; i < cart.length; i++) {

    totalPrice = totalPrice +
      cart[i].price * cart[i].quantity;

  }


  // 9. Shopping cart page
  if (showCart === true) {

    return (

      <div className="app">

        <nav className="navbar">

          <h2>WU Canteen</h2>

          <button onClick={() => setShowCart(false)}>
            Back to Menu
          </button>

        </nav>


        <main className="container">

          <h1>My Shopping Cart</h1>

          {cart.length === 0 && (
            <p>Your cart is empty.</p>
          )}


          {cart.map(function(food) {

            return (

              <div className="cart-item" key={food.id}>

                <img src={food.image} alt={food.name} />

                <div className="cart-details">

                  <h3>{food.name}</h3>

                  <p>{food.price.toLocaleString()} ៛</p>

                  <div className="quantity">

                    <button onClick={() => decrease(food.id)}>
                      -
                    </button>

                    <span>{food.quantity}</span>

                    <button onClick={() => increase(food.id)}>
                      +
                    </button>

                  </div>

                </div>

                <h3>
                  {(food.price * food.quantity).toLocaleString()} ៛
                </h3>

              </div>

            );

          })}


          <div className="total">

            <h3>Total Items: {totalQuantity}</h3>

            <h2>Total: {totalPrice.toLocaleString()} ៛</h2>

          </div>


          <button
            className="clear-button"
            onClick={() => setCart([])}
            disabled={cart.length === 0}
          >
            Clear Cart
          </button>

        </main>

      </div>

    );

  }


  // 10. Main menu page
  return (

    <div className="app">

      <nav className="navbar">

        <h2>WU Canteen</h2>

        <button onClick={() => setShowCart(true)}>
          My Cart ({totalQuantity})
        </button>

      </nav>


      <header className="hero">

        <p>WELCOME TO WU CANTEEN</p>

        <h1>
          Delicious Food.
          <br />
          Happy Moments.
        </h1>

        <p>Fresh Khmer favourites, prepared with care.</p>

        <button onClick={() => window.scrollTo({
          top: 500,
          behavior: "smooth"
        })}>
          Explore Menu
        </button>

      </header>


      <main className="container">

        <h1>Explore Our Menu</h1>

        <p className="subtitle">
          Choose your favourite food.
        </p>


        {/* Category buttons */}

        <div className="categories">

          <button onClick={() => setCategory("All")}>
            All
          </button>

          <button onClick={() => setCategory("Rice")}>
            Rice
          </button>

          <button onClick={() => setCategory("Noodles")}>
            Noodles
          </button>

          <button onClick={() => setCategory("Drinks")}>
            Drinks
          </button>

        </div>


        {/* Food cards */}

        <div className="food-grid">

          {showFoods.map(function(food) {

            return (

              <DishCard
                key={food.id}
                food={food}
                addToCart={addToCart}
              />

            );

          })}

        </div>

      </main>


      <footer>

        <h2>WU Canteen</h2>

        <p>Fresh Food. Great Taste. Happy People.</p>

        <p>© 2026 WU Canteen</p>

      </footer>

    </div>

  );

}

export default App;
