
import React from "react";
import { Plus } from "lucide-react";

export default function ProductCard({
  product,
  onAdd,
  onView
}) {
  return (
    <article className="product-card">

      <button
        className="product-image-button"
        onClick={() => onView(product)}
      >
        <img
          src={product.image}
          alt={product.name}
        />

        {product.tag && (
          <span className="product-tag">
            {product.tag}
          </span>
        )}
      </button>

      <div className="product-info">

        <div>
          <p className="product-category">
            {product.category}
          </p>

          <h3>{product.name}</h3>

          <div className="price-row">
            <strong>
              ₹{product.price.toLocaleString("en-IN")}
            </strong>

            <del>
              ₹{product.oldPrice.toLocaleString("en-IN")}
            </del>
          </div>
        </div>

        <button
          className="add-btn"
          onClick={() => onAdd(product)}
          aria-label="Add to cart"
        >
          <Plus size={18} />
        </button>

      </div>
    </article>
  );
}
