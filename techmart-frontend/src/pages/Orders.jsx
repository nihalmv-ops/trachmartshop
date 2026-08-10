import { Link } from "react-router-dom";
import { Package, ArrowLeft } from "lucide-react";
import { formatINR } from "../utils/format";

export default function Orders() {
  const orders = (() => {
    try {
      const saved = localStorage.getItem("technest_orders");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  })();

  if (orders.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-surface-light border border-border flex items-center justify-center">
            <Package size={36} className="text-accent" />
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-ink">
            No Orders Yet
          </h1>

          <p className="mt-3 text-ink-faint">
            Your previous orders will appear here.
          </p>

          <Link
            to="/"
            className="btn-primary inline-flex items-center gap-2 mt-7"
          >
            <ArrowLeft size={18} />
            Browse Products
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">

      {/* Header */}

      <div className="mb-10">

        <p className="text-accent uppercase tracking-[4px] text-sm font-semibold">
          My Account
        </p>

        <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold text-ink">
          My Orders
        </h1>

        <p className="mt-3 text-ink-faint">
          View your previous orders and order details.
        </p>

      </div>

      {/* Orders */}

      <div className="flex flex-col gap-5">

        {orders.map((order) => (

          <div
            key={order.id}
            className="bg-surface border border-border rounded-2xl p-5 md:p-6"
          >

            {/* Order Header */}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

              <div>

                <p className="text-xs uppercase tracking-wider text-ink-faint font-mono">
                  Order ID
                </p>

                <h2 className="mt-1 font-semibold text-ink">
                  #{order.id}
                </h2>

                <p className="mt-1 text-sm text-ink-faint">
                  {order.date || "Order placed successfully"}
                </p>

              </div>

              <div className="text-left md:text-right">

                <p className="text-xs text-ink-faint">
                  Total
                </p>

                <p className="text-xl font-display font-bold text-ink">
                  {formatINR(order.total || 0)}
                </p>

                <span className="inline-flex mt-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold">
                  {order.status || "Confirmed"}
                </span>

              </div>

            </div>

            {/* Divider */}

            <div className="border-t border-border my-5" />

            {/* Products */}

            <div className="flex flex-col gap-4">

              {(order.items || []).map((item) => (

                <div
                  key={item.id}
                  className="flex items-center gap-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover bg-surface-light border border-border"
                  />

                  <div className="flex-1 min-w-0">

                    <Link
                      to={`/product/${item.id}`}
                      className="font-semibold text-ink hover:text-accent transition-colors"
                    >
                      {item.name}
                    </Link>

                    <p className="text-sm text-ink-faint mt-1">
                      Qty: {item.qty}
                    </p>

                  </div>

                  <p className="font-semibold text-ink">
                    {formatINR(item.price * item.qty)}
                  </p>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}