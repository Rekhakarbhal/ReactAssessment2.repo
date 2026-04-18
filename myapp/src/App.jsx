import React, { Component } from "react";
import "./App.css";

class App extends Component {
  constructor() {
    super();

    this.state = {
      selectedCategory: "All",
      products: [
        { id: 1, name: "iPhone 14", price: 80000, category: "Phones" },
        { id: 2, name: "Samsung Galaxy", price: 60000, category: "Phones" },
        { id: 3, name: "Nike Shoes", price: 5000, category: "Shoes" },
        { id: 4, name: "Adidas Shoes", price: 4500, category: "Shoes" },
        { id: 5, name: "Rolex Watch", price: 25000, category: "Watches" },
        { id: 6, name: "Casio Watch", price: 3000, category: "Watches" },
        { id: 7, name: "T-Shirt", price: 800, category: "Clothes" },
        { id: 8, name: "Jeans", price: 1500, category: "Clothes" }
      ]
    };
  }

  handleCategory = (category) => {
    this.setState({ selectedCategory: category });
  };

  render() {
    const { products, selectedCategory } = this.state;

  
    const filteredProducts =
      selectedCategory === "All"
        ? products
        : products.filter(
            (item) => item.category === selectedCategory
          );

    return (
      <div className="container">
        <h1>E-Commerce Store</h1>

      
        <div className="buttons">
          {["All", "Phones", "Shoes", "Watches", "Clothes"].map((cat) => (
            <button
              key={cat}
              className={selectedCategory === cat ? "active" : ""}
              onClick={() => this.handleCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        
        <div className="products">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <div className="card" key={item.id}>
                <h3>{item.name}</h3>
                <p>Price: ₹{item.price}</p>
                <p>Category: {item.category}</p>
              </div>
            ))
          ) : (
            <h2>No Products Found</h2>
          )}
        </div>
      </div>
    );
  }
}

export default App;