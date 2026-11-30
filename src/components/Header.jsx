
import React from "react";
import { Search, ShoppingBag, Menu, X, UserRound } from "lucide-react";

export default function Header({
  cartCount,
  onCart,
  search,
  setSearch,
  menuOpen,
  setMenuOpen,
  onDashboard
}) {
  return (
    <header className="header">

      <button
        className="mobile-menu icon-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      <a href="#" className="logo">
        LEVIS<span>.</span>
      </a>

      <nav className={`nav ${menuOpen ? "nav-open" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
        <a href="#shop" onClick={() => setMenuOpen(false)}>Collections</a>
        <a href="#footer" onClick={() => setMenuOpen(false)}>About</a>
      </nav>

      <div className="header-right">

        <button
          className="icon-btn account-btn"
          onClick={onDashboard}
          title="Open store dashboard"
          aria-label="Open store dashboard"
        >
          <UserRound size={19} />
        </button>

        <label className="header-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search products"
            aria-label="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <button
          className="icon-btn bag-btn"
          onClick={onCart}
          aria-label={`Open shopping bag, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
        >
          <ShoppingBag size={20} />
          <span>{cartCount}</span>
        </button>

      </div>
    </header>
  );
}
