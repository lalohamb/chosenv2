"use client";

import { useState } from "react";
import { ShoppingBag, Plus, Minus, X, Download } from "lucide-react";
import { products, productLines, type Product } from "@/data/products";
import SectionHeading from "@/components/ui/SectionHeading";
import { useCart, type CartItem } from "@/lib/cart/useCart";

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (p: Product, note?: string) => void;
}) {
  const [note, setNote] = useState("");

  const categoryIcon = {
    apparel: "👕",
    spiritual: "🙏",
    book: "📖",
    digital: "🎵",
  }[product.category];

  return (
    <div
      className="flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(197,138,50,0.18)",
      }}
    >
      <div
        className="flex items-center justify-center h-40 text-5xl"
        style={{
          background: "linear-gradient(135deg, #141016 0%, #41204F 100%)",
          borderBottom: "1px solid rgba(197,138,50,0.12)",
        }}
      >
        {categoryIcon}
      </div>

      <div className="flex flex-col flex-1 p-5">
        <p
          className="text-[0.58rem] tracking-[0.25em] uppercase mb-1 font-medium"
          style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
        >
          {product.line}
        </p>
        <h3
          className="text-[0.95rem] font-medium tracking-[0.05em] text-[#F5F4F3] mb-2 flex-1"
          style={{ fontFamily: "var(--font-montserrat)" }}
        >
          {product.name}
        </h3>
        <p
          className="text-[0.78rem] leading-relaxed mb-4"
          style={{ color: "rgba(217,202,184,0.75)", fontFamily: "var(--font-montserrat)" }}
        >
          {product.description}
        </p>

        {product.customizable && (
          <>
            <p
              className="text-[0.62rem] tracking-[0.15em] uppercase mb-2 flex items-center gap-1"
              style={{ color: "rgba(197,138,50,0.7)", fontFamily: "var(--font-montserrat)" }}
            >
              ✦ Custom &amp; Prayer-Covered
            </p>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Size, color, personalization notes…"
              rows={2}
              className="mb-3 text-[0.75rem] rounded-lg px-3 py-2 resize-none outline-none focus-visible:ring-1 focus-visible:ring-[#C58A32]"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(197,138,50,0.25)",
                color: "#F5F4F3",
                fontFamily: "var(--font-montserrat)",
              }}
            />
          </>
        )}

        {product.category === "digital" && (
          <p
            className="text-[0.62rem] tracking-[0.15em] uppercase mb-3 flex items-center gap-1"
            style={{ color: "rgba(197,138,50,0.7)", fontFamily: "var(--font-montserrat)" }}
          >
            <Download size={10} aria-hidden="true" /> Digital Download
          </p>
        )}

        <div className="flex items-center justify-between mt-auto">
          <span
            className="text-lg font-semibold"
            style={{
              fontFamily: "var(--font-montserrat)",
              background: "linear-gradient(90deg, #F5D58D, #C58A32)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            ${product.price}
          </span>
          <button
            onClick={() => onAdd(product, note || undefined)}
            className="flex items-center gap-2 px-4 py-2 rounded-full text-[0.72rem] font-semibold tracking-[0.1em] uppercase transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
            style={{
              fontFamily: "var(--font-montserrat)",
              background: "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)",
              color: "#1a0e00",
              boxShadow: "0 2px 12px rgba(197,138,50,0.3)",
            }}
          >
            <Plus size={12} aria-hidden="true" /> Add
          </button>
        </div>
      </div>
    </div>
  );
}

function CartDrawer({
  cart,
  onClose,
  onUpdate,
  onRemove,
  onCheckout,
  loading,
}: {
  cart: CartItem[];
  onClose: () => void;
  onUpdate: (id: string, qty: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
  loading: boolean;
}) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed top-0 right-0 z-50 h-full w-full max-w-sm flex flex-col"
        style={{
          background: "linear-gradient(160deg, #141016 0%, #08080B 100%)",
          borderLeft: "1px solid rgba(197,138,50,0.2)",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        <div
          className="flex items-center justify-between px-6 py-5"
          style={{ borderBottom: "1px solid rgba(197,138,50,0.15)" }}
        >
          <h2
            className="text-[0.75rem] font-semibold tracking-[0.25em] uppercase"
            style={{ color: "#F5D58D", fontFamily: "var(--font-montserrat)" }}
          >
            Your Order ({cart.length})
          </h2>
          <button
            onClick={onClose}
            aria-label="Close cart"
            className="p-1 text-[#D9CAB8] hover:text-[#F5D58D] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32] rounded"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {cart.length === 0 ? (
            <p
              className="text-center text-[0.82rem] mt-10"
              style={{ color: "rgba(217,202,184,0.5)", fontFamily: "var(--font-montserrat)" }}
            >
              Your cart is empty.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 pb-4"
                style={{ borderBottom: "1px solid rgba(197,138,50,0.1)" }}
              >
                <div className="flex-1">
                  <p
                    className="text-[0.82rem] font-medium text-[#F5F4F3] mb-1"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {item.name}
                  </p>
                  <p
                    className="text-[0.72rem]"
                    style={{ color: "#C58A32", fontFamily: "var(--font-montserrat)" }}
                  >
                    ${item.price} each
                  </p>
                  {item.customNote && (
                    <p
                      className="text-[0.68rem] mt-1 italic"
                      style={{ color: "rgba(217,202,184,0.5)", fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.customNote}
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="text-[rgba(217,202,184,0.4)] hover:text-[#F5D58D] transition-colors"
                  >
                    <X size={12} />
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdate(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                      style={{ border: "1px solid rgba(197,138,50,0.3)", color: "#D9CAB8" }}
                    >
                      <Minus size={10} />
                    </button>
                    <span
                      className="text-[0.82rem] w-4 text-center text-[#F5F4F3]"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdate(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-colors hover:bg-white/10"
                      style={{ border: "1px solid rgba(197,138,50,0.3)", color: "#D9CAB8" }}
                    >
                      <Plus size={10} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div
            className="px-6 py-5"
            style={{ borderTop: "1px solid rgba(197,138,50,0.15)" }}
          >
            <div className="flex justify-between mb-5">
              <span
                className="text-[0.82rem] tracking-[0.1em]"
                style={{ color: "rgba(217,202,184,0.7)", fontFamily: "var(--font-montserrat)" }}
              >
                Total
              </span>
              <span
                className="text-lg font-semibold"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  background: "linear-gradient(90deg, #F5D58D, #C58A32)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                ${total.toFixed(2)}
              </span>
            </div>
            <button
              onClick={onCheckout}
              disabled={loading}
              className="w-full py-3.5 rounded-full font-semibold text-[0.78rem] tracking-[0.12em] uppercase transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D58D]"
              style={{
                fontFamily: "var(--font-montserrat)",
                background: "linear-gradient(135deg, #8B5E1A 0%, #C58A32 40%, #F5D58D 70%, #C58A32 100%)",
                color: "#1a0e00",
                boxShadow: "0 4px 16px rgba(197,138,50,0.35)",
              }}
            >
              {loading ? "Redirecting…" : "Checkout Securely"}
            </button>
            <p
              className="text-center text-[0.65rem] mt-3"
              style={{ color: "rgba(217,202,184,0.4)", fontFamily: "var(--font-montserrat)" }}
            >
              Powered by Stripe · Secure checkout
            </p>
          </div>
        )}
      </div>
    </>
  );
}

export default function ShopClient() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const { cart, addToCart, updateQty, removeItem, cartCount } = useCart();

  const filtered =
    activeFilter === "All"
      ? products
      : products.filter((p) => p.line === activeFilter);

  const handleAdd = (product: Product, note?: string) => {
    addToCart(product, note);
    setCartOpen(true);
  };

  const handleCheckout = async () => {
    setCheckoutLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({ id: item.id, quantity: item.quantity })),
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        console.error("Checkout error:", data.error);
      }
    } catch (err) {
      console.error("Checkout failed:", err);
    } finally {
      setCheckoutLoading(false);
    }
  };

  return (
    <>
      {/* Cart toggle */}
      <div className="flex justify-end mb-8">
        <button
          onClick={() => setCartOpen(true)}
          className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-[0.75rem] font-medium tracking-[0.12em] uppercase transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
          style={{
            fontFamily: "var(--font-montserrat)",
            border: "1.5px solid rgba(197,138,50,0.4)",
            color: "#F5D58D",
            background: "rgba(197,138,50,0.06)",
          }}
          aria-label={`Open cart, ${cartCount} items`}
        >
          <ShoppingBag size={15} aria-hidden="true" />
          Cart
          {cartCount > 0 && (
            <span
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center text-[0.6rem] font-bold"
              style={{ background: "#C58A32", color: "#1a0e00" }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Filter products by line">
        {productLines.map((line) => (
          <button
            key={line}
            role="tab"
            aria-selected={activeFilter === line}
            onClick={() => setActiveFilter(line)}
            className="px-4 py-2 rounded-full text-[0.7rem] font-medium tracking-[0.12em] uppercase transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C58A32]"
            style={{
              fontFamily: "var(--font-montserrat)",
              background:
                activeFilter === line
                  ? "linear-gradient(135deg, #8B5E1A, #C58A32 50%, #F5D58D)"
                  : "rgba(255,255,255,0.04)",
              color: activeFilter === line ? "#1a0e00" : "rgba(217,202,184,0.7)",
              border:
                activeFilter === line
                  ? "none"
                  : "1px solid rgba(197,138,50,0.2)",
            }}
          >
            {line}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} onAdd={handleAdd} />
        ))}
      </div>

      {/* Custom order note */}
      <div
        className="mt-12 p-6 rounded-2xl text-center"
        style={{
          background: "rgba(197,138,50,0.06)",
          border: "1px solid rgba(197,138,50,0.2)",
        }}
      >
        <p
          className="text-[0.82rem] leading-relaxed"
          style={{ color: "rgba(217,202,184,0.8)", fontFamily: "var(--font-montserrat)" }}
        >
          All customizable products are made to order and prayed over before shipping.
          After checkout you will receive an email with customization details.
          Questions?{" "}
          <a
            href="/contact"
            className="underline hover:text-[#F5D58D] transition-colors"
            style={{ color: "#C58A32" }}
          >
            Contact us
          </a>
          .
        </p>
      </div>

      {/* Cart drawer */}
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onUpdate={updateQty}
          onRemove={removeItem}
          onCheckout={handleCheckout}
          loading={checkoutLoading}
        />
      )}
    </>
  );
}
