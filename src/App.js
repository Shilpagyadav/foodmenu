import React, { useState } from "react";
import "./App.css";

const menu = [
  {
    id: 1,
    name: "Veg Biryani",
    price: 180,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=400",
  },
  {
    id: 2,
    name: "Paneer Butter Masala",
    price: 220,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400",
  },
  {
    id: 3,
    name: "Chicken Biryani",
    price: 260,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=400",
  },
  {
    id: 4,
    name: "Chicken Burger",
    price: 150,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
  },
  {
    id: 5,
    name: "Veg Pizza",
    price: 200,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
  },
  {
    id: 6,
    name: "Chicken Pizza",
    price: 280,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
  },
  {
    id: 7,
    name: "Fried Rice",
    price: 170,
    category: "Veg",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400",
  },
  {
    id: 8,
    name: "Grilled Chicken",
    price: 320,
    category: "Non-Veg",
    image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=400",
  },
];

function App() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const filteredMenu = menu.filter((item) => {
    const matchCategory =
      category === "All" || item.category === category;

    const matchSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  const addToCart = (item) => {
    const exist = cart.find((x) => x.id === item.id);

    if (exist) {
      setCart(
        cart.map((x) =>
          x.id === item.id
            ? { ...x, quantity: x.quantity + 1 }
            : x
        )
      );
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const increaseQty = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQty = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const tax = Math.round(subtotal * 0.05);

  const total = subtotal + tax;

  return (
    <div className="container">

      {/* Header */}

      <div className="header">
        <h2>🍽 Restaurant Menu</h2>
        <div className="admin">Welcome Admin 👤</div>
      </div>

      {/* Search */}

      <div className="top-bar">
        <input
          type="text"
          placeholder="Search food..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category */}

      <div className="category">
        <button onClick={() => setCategory("All")}>
          All
        </button>

        <button onClick={() => setCategory("Veg")}>
          🟢 Veg
        </button>

        <button onClick={() => setCategory("Non-Veg")}>
          🔴 Non-Veg
        </button>
      </div>

      <div className="content">

        {/* Food Section */}

        <div className="foods">

          {filteredMenu.map((item) => (
            <div className="card" key={item.id}>

              <img src={item.image} alt={item.name} />

              <h3>{item.name}</h3>

              <p className="price">
                ₹ {item.price}
              </p>

              <button
                className="add-btn"
                onClick={() => addToCart(item)}
              >
                Add to Cart
              </button>

            </div>
          ))}

        </div>

        {/* Cart */}

        <div className="cart">

          <h2>My Cart</h2>

          {cart.length === 0 ? (
            <p>No items added.</p>
          ) : (
            cart.map((item) => (
              <div
                className="cart-item"
                key={item.id}
              >
                <div>
                  <h4>{item.name}</h4>
                  <p>₹ {item.price}</p>
                </div>

                <div className="qty">

                  <button
                    onClick={() =>
                      decreaseQty(item.id)
                    }
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() =>
                      increaseQty(item.id)
                    }
                  >
                    +
                  </button>

                </div>

              </div>
            ))
          )}

          <hr />

          <div className="summary">

            <p>
              <span>Subtotal</span>
              <span>₹ {subtotal}</span>
            </p>

            <p>
              <span>Tax (5%)</span>
              <span>₹ {tax}</span>
            </p>

            <h3>
              <span>Total</span>
              <span>₹ {total}</span>
            </h3>

            <button className="checkout">
              Checkout
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;