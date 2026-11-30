
import React, { useState } from "react";
import {
  CheckCircle2,
  X,
  Minus,
  Plus,
  ShoppingBag,
  Trash2
} from "lucide-react";

export default function CartDrawer({
  open,
  onClose,
  cart,
  onQuantity,
  onRemove,
  onCheckout
}) {
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!open) return null;

  const handleClose = () => {
    setOrderPlaced(false);
    onClose();
  };

  const handleCheckout = () => {
    onCheckout();
    setOrderPlaced(true);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <div className="drawer-overlay" onClick={handleClose}>

      <aside
        className="cart-drawer"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="drawer-header">
          <div>
            <span className="eyebrow">YOUR SELECTION</span>
            <h2>Your Bag ({cartCount})</h2>
          </div>

          <button className="icon-btn" onClick={handleClose} aria-label="Close bag">
            <X />
          </button>
        </div>

        {orderPlaced ? (
          <div className="order-confirmation" role="status" aria-live="polite">
            <CheckCircle2 size={48} />
            <h3>Order placed!</h3>
            <p>Thank you for your order. Your bag is now empty.</p>
            <button className="dark-btn" onClick={handleClose}>
              Continue Shopping
            </button>
          </div>
        ) : cart.length === 0 ? (

          <div className="empty-cart">
            <ShoppingBag size={38} />
            <h3>Your bag is empty</h3>
            <p>Find something you'll love.</p>

            <button className="dark-btn" onClick={handleClose}>
              Continue Shopping
            </button>
          </div>

        ) : (

          <>
            <div className="cart-list">

              {cart.map((item) => (

                <div className="cart-item" key={item.id}>

                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-detail">

                    <strong>{item.name}</strong>

                    <span>
                      ₹{item.price.toLocaleString("en-IN")}
                    </span>

                    <div className="quantity">

                      <button onClick={() => onQuantity(item.id, -1)}>
                        <Minus size={13} />
                      </button>

                      <span>{item.quantity}</span>

                      <button onClick={() => onQuantity(item.id, 1)}>
                        <Plus size={13} />
                      </button>

                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={16} />
                  </button>

                </div>
              ))}

            </div>

            <div className="cart-summary">

              <div>
                <span>Subtotal</span>

                <strong>
                  ₹{total.toLocaleString("en-IN")}
                </strong>
              </div>

              <p>Shipping and taxes calculated at checkout.</p>

              <button
                className="dark-btn checkout-btn"
                onClick={handleCheckout}
              >
                Place Order
              </button>

            </div>
          </>

        )}

      </aside>
    </div>
  );
}
