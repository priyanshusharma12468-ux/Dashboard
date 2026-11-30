
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Truck,
  RotateCcw,
  ShieldCheck,
  Instagram
} from "lucide-react";

import Header from "./components/Header";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import Dashboard from "./components/dashboard";
import { products } from "./data/products";

const categories = [
  "All",
  "Outerwear",
  "T-shirts",
  "Denim",
  "Sweatshirts",
  "Shoes"
];

export default function App() {
  const [route, setRoute] = useState(
    window.location.pathname === "/store" ? "store" : "dashboard"
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(window.location.pathname === "/store" ? "store" : "dashboard");
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (nextRoute) => {
    const path = nextRoute === "store" ? "/store" : "/";
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setRoute(nextRoute);
  };

  const filteredProducts = useMemo(
    () => products.filter((product) =>
      (category === "All" || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase())
    ),
    [category, search]
  );

  const addToCart = (product) => {
    setCart((current) => {
      const exists = current.find((item) => item.id === product.id);
      if (exists) {
        return current.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (id, amount) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((current) => current.filter((item) => item.id !== id));
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  if (route === "dashboard") {
    return <Dashboard onBack={() => navigate("store")} cartCount={cartCount} />;
  }

  return (
    <>
      <Header
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
        search={search}
        setSearch={setSearch}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
        onDashboard={() => navigate("dashboard")}
      />

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <span className="eyebrow">THE EVERYDAY COLLECTION · 2026</span>
            <h1>Wear what<br /><em>feels like you.</em></h1>
            <p>Simple pieces. Better basics. A little more you, every day.</p>
            <a href="#shop" className="dark-btn hero-btn">
              Explore Collection <ArrowRight size={17} />
            </a>
            <div className="hero-caption">
              <span></span>
              MADE FOR EVERYDAY LIVING
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=1500"
              alt="Fashion collection"
            />
            <div className="image-caption">NEW SEASON / 01</div>
          </div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <span className="eyebrow">A FEW GOOD THINGS</span>
              <h2>Shop the Collection</h2>
              <p>Everyday favourites, picked for you.</p>
            </div>
            <span className="product-count">{filteredProducts.length} Products</span>
          </div>

          <div className="filter-row">
            <div className="category-tabs">
              {categories.map((item) => (
                <button
                  key={item}
                  className={category === item ? "selected" : ""}
                  onClick={() => setCategory(item)}
                >
                  {item}
                </button>
              ))}
            </div>
            <span className="sort-label">
              JUST FOR YOU <ArrowUpRight size={13} />
            </span>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
                onView={setSelectedProduct}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-results">No products found. Try another search.</div>
          )}
        </section>

        <section className="editorial">
          <div className="editorial-image">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200"
              alt="Fashion editorial"
            />
          </div>
          <div className="editorial-copy">
            <span className="eyebrow">LESS, BUT BETTER</span>
            <h2>Good clothes.<br /><em>Good days.</em></h2>
            <p>
              We believe getting dressed should be the easiest part of your day.
              Discover versatile staples that work together and work for you.
            </p>
            <a href="#shop">Find Your Everyday <ArrowRight size={16} /></a>
          </div>
        </section>

        <section className="benefits">
          <div><Truck /><strong>Free Shipping</strong><span>On orders over ₹2,000</span></div>
          <div><RotateCcw /><strong>Easy Returns</strong><span>Within 7 days of delivery</span></div>
          <div><ShieldCheck /><strong>Secure Checkout</strong><span>Safe and simple payments</span></div>
        </section>
      </main>

      <footer className="footer" id="footer">
        <div>
          <a href="#" className="logo">LEVIS<span>.</span></a>
          <p>Everyday essentials. Made to be lived in.</p>
        </div>
        <div className="footer-links">
          <a href="#shop">Shop</a>
          <a href="#home">Our Story</a>
          <a href="mailto:hello@levis-demo.example">Contact</a>
        </div>
        <div className="footer-social">
          <Instagram size={17} />
          <span>© 2026 LEVIS Store Demo</span>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={() => setCart([])}
      />

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close icon-btn"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>
            <img src={selectedProduct.image} alt={selectedProduct.name} />
            <div className="modal-detail">
              <span className="eyebrow">{selectedProduct.category}</span>
              <h2>{selectedProduct.name}</h2>
              <strong>₹{selectedProduct.price.toLocaleString("en-IN")}</strong>
              <p>{selectedProduct.description}</p>
              <button
                className="dark-btn"
                onClick={() => {
                  addToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                Add to Bag <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
