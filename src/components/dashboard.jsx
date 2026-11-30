import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  DollarSign,
  LayoutDashboard,
  Package,
  Search,
  ShoppingCart,
  Store
} from "lucide-react";
import { products as storeProducts } from "../data/products";

const categories = [...new Set(storeProducts.map((product) => product.category))];
const categoryData = categories.map((category) => ({
  name: category,
  count: storeProducts.filter((product) => product.category === category).length
}));
const catalogValue = storeProducts.reduce((total, product) => total + product.price, 0);
const recentProducts = storeProducts.slice(-4).reverse();

export default function Dashboard({ onBack, cartCount }) {
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(
    () => storeProducts.filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );
  const maxCategoryCount = Math.max(...categoryData.map(({ count }) => count));

  return (
    <div className="dashboard-page">
      <aside className="dashboard-sidebar">
        <a className="dashboard-brand" href="#overview" aria-label="LEVIS store dashboard">
          <span className="brand-mark">L</span>
          <strong>LEVIS<span>.</span></strong>
        </a>

        <p className="dashboard-nav-label">STORE</p>
        <nav className="dashboard-nav" aria-label="Dashboard navigation">
          <a className="nav-item active" href="#overview">
            <LayoutDashboard size={17} />
            <span>Overview</span>
          </a>
          <a className="nav-item" href="#catalog">
            <Package size={17} />
            <span>Products</span>
          </a>
        </nav>

        <div className="dashboard-sidebar-bottom">
          <span className="dashboard-sidebar-label">YOUR STORE</span>
          <button className="nav-item storefront-link" onClick={onBack}>
            <Store size={17} />
            <span>View storefront</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-topbar">
          <div className="dashboard-breadcrumb">
            <span>LEVIS</span>
            <span className="breadcrumb-divider">/</span>
            <strong>Overview</strong>
          </div>
          <div className="topbar-actions">
            <label className="dashboard-search">
              <Search size={16} aria-hidden="true" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search products"
                aria-label="Search products in dashboard"
              />
            </label>
            <button className="dashboard-store-button" onClick={onBack}>
              <ArrowLeft size={15} />
              <span>Back to store</span>
            </button>
            <span className="avatar" aria-label="Store admin">SA</span>
          </div>
        </header>

        <div className="dashboard-content" id="overview">
          <div className="dashboard-page-heading">
            <div>
              <span className="dashboard-eyebrow">YOUR STORE AT A GLANCE</span>
              <h1>Dashboard</h1>
              <p>A simple overview of your LEVIS store.</p>
            </div>
            <a className="dashboard-view-link" href="#catalog">
              Browse products <ArrowUpRight size={15} />
            </a>
          </div>

          <section className="metrics-grid" aria-label="Store summary">
            <article className="metric-card">
              <div className="metric-icon"><Package size={19} /></div>
              <div className="metric-copy">
                <small>Products</small>
                <strong>{storeProducts.length}</strong>
                <span>In your catalog</span>
              </div>
            </article>
            <article className="metric-card">
              <div className="metric-icon"><Store size={19} /></div>
              <div className="metric-copy">
                <small>Categories</small>
                <strong>{categories.length}</strong>
                <span>Product collections</span>
              </div>
            </article>
            <article className="metric-card">
              <div className="metric-icon"><ShoppingCart size={19} /></div>
              <div className="metric-copy">
                <small>Items in cart</small>
                <strong>{cartCount}</strong>
                <span>In this browsing session</span>
              </div>
            </article>
            <article className="metric-card">
              <div className="metric-icon"><DollarSign size={19} /></div>
              <div className="metric-copy">
                <small>Catalog value</small>
                <strong>₹{catalogValue.toLocaleString("en-IN")}</strong>
                <span>Combined listed prices</span>
              </div>
            </article>
          </section>

          <section className="dashboard-grid" aria-label="Catalog insights">
            <article className="dashboard-card category-card">
              <div className="card-heading">
                <div>
                  <h2>Products by category</h2>
                  <p>See how your catalog is organized.</p>
                </div>
                <span className="card-heading-icon"><Package size={17} /></span>
              </div>
              <div className="category-chart">
                {categoryData.map(({ name, count }) => (
                  <div className="category-row" key={name}>
                    <span className="category-name">{name}</span>
                    <div
                      className="category-bar-track"
                      role="img"
                      aria-label={`${count} ${name} products`}
                    >
                      <span style={{ width: `${(count / maxCategoryCount) * 100}%` }} />
                    </div>
                    <strong>{count}</strong>
                  </div>
                ))}
              </div>
              <a className="card-footer-link" href="#catalog">
                View all products <ArrowUpRight size={14} />
              </a>
            </article>

            <article className="dashboard-card recent-card">
              <div className="card-heading">
                <div>
                  <h2>Recently added</h2>
                  <p>Fresh picks from your collection.</p>
                </div>
                <a className="text-link" href="#catalog">See all</a>
              </div>
              <div className="recent-products">
                {recentProducts.map((product) => (
                  <div className="recent-product" key={product.id}>
                    <img src={product.image} alt="" />
                    <div className="recent-product-copy">
                      <strong>{product.name}</strong>
                      <span>{product.category}</span>
                    </div>
                    <strong className="recent-product-price">
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="dashboard-card catalog-card" id="catalog">
            <div className="card-heading">
              <div>
                <h2>Product catalog</h2>
                <p>{filteredProducts.length} {filteredProducts.length === 1 ? "item" : "items"} in your store</p>
              </div>
              <span className="catalog-heading-icon"><Package size={17} /></span>
            </div>
            {filteredProducts.length > 0 ? (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map((product) => (
                      <tr key={product.id}>
                        <td>
                          <div className="catalog-product">
                            <img src={product.image} alt="" />
                            <span>{product.name}</span>
                          </div>
                        </td>
                        <td><span className="category-pill">{product.category}</span></td>
                        <td className="catalog-price">₹{product.price.toLocaleString("en-IN")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="dashboard-empty">No products match “{search}”. Try a different search.</div>
            )}
          </section>

          <footer className="dashboard-footer">© 2026 LEVIS Store · Everyday essentials, made to be lived in.</footer>
        </div>
      </main>
    </div>
  );
}
