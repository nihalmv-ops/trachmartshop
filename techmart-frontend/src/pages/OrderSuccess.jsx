import { Link, useLocation, useParams } from "react-router-dom";
import {
  CheckCircle,
  Package,
  ShoppingBag,
} from "lucide-react";
import { formatINR } from "../utils/format";

const ORDERS_KEY = "technest_orders";

export default function OrderSuccess() {
  const location = useLocation();
  const { orderId } = useParams();

  let order = location.state?.order;

  // If page is refreshed, get order from localStorage
  if (!order && orderId) {
    try {
      const orders = JSON.parse(
        localStorage.getItem(ORDERS_KEY) || "[]"
      );

      order = orders.find(
        (item) => item.id === orderId
      );
    } catch {
      order = null;
    }
  }

  if (!order) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="text-center">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-surface border border-border flex items-center justify-center">
            <Package
              size={36}
              className="text-accent"
            />
          </div>

          <h1 className="mt-6 font-display text-3xl font-bold text-ink">
            Order Not Found
          </h1>

          <p className="mt-3 text-ink-faint">
            We couldn't find this order.
          </p>

          <Link
            to="/orders"
            className="btn-primary inline-flex mt-7"
          >
            View Orders
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">

      <div className="max-w-3xl mx-auto">

        {/* Success */}

        <div className="text-center">

          <div className="w-24 h-24 mx-auto rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center">

            <CheckCircle
              size={52}
              className="text-accent"
            />

          </div>

          <p className="mt-7 text-accent uppercase tracking-[4px] text-sm font-semibold">
            Order Confirmed
          </p>

          <h1 className="mt-3 font-display text-4xl md:text-5xl font-bold text-ink">
            Thank You!
          </h1>

          <p className="mt-3 text-ink-faint">
            Your order has been placed successfully.
          </p>

        </div>

        {/* Order Card */}

        <div className="mt-10 bg-surface border border-border rounded-2xl p-6">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-border">

            <div>
              <p className="text-xs uppercase tracking-wider text-ink-faint">
                Order ID
              </p>

              <p className="mt-1 font-mono font-semibold text-ink">
                {order.id}
              </p>
            </div>

            <div className="text-left sm:text-right">

              <p className="text-xs uppercase tracking-wider text-ink-faint">
                Status
              </p>

              <span className="inline-flex mt-1 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                {order.status || "Confirmed"}
              </span>

            </div>

          </div>

          {/* Products */}

          <div className="py-5">

            <h2 className="font-display font-semibold text-lg text-ink mb-4">
              Ordered Products
            </h2>

            <div className="flex flex-col gap-4">

              {order.items?.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover bg-surface-light"
                  />

                  <div className="min-w-0 flex-1">

                    <h3 className="font-semibold text-ink truncate">
                      {item.name}
                    </h3>

                    <p className="text-sm text-ink-faint mt-1">
                      Qty: {item.qty}
                    </p>

                  </div>

                  <p className="font-semibold text-ink">
                    {formatINR(
                      Number(item.price) *
                        Number(item.qty)
                    )}
                  </p>

                </div>
              ))}

            </div>

          </div>

          {/* Total */}

          <div className="border-t border-border pt-5">

            <div className="flex justify-between text-sm">
              <span className="text-ink-faint">
                Subtotal
              </span>

              <span className="text-ink">
                {formatINR(order.subtotal)}
              </span>
            </div>

            <div className="flex justify-between text-sm mt-2">
              <span className="text-ink-faint">
                Shipping
              </span>

              <span className="text-ink">
                {order.shipping === 0
                  ? "Free"
                  : formatINR(order.shipping)}
              </span>
            </div>

            <div className="flex justify-between mt-4 pt-4 border-t border-border">

              <span className="font-semibold text-ink">
                Total
              </span>

              <span className="font-display font-bold text-xl text-ink">
                {formatINR(order.total)}
              </span>

            </div>

          </div>

        </div>

        {/* Buttons */}

        <div className="mt-7 flex flex-col sm:flex-row gap-3">

          <Link
            to="/orders"
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 font-semibold text-ink hover:border-accent hover:text-accent transition"
          >
            <Package size={18} />
            View Orders
          </Link>

          <Link
            to="/"
            className="flex-1 btn-primary inline-flex items-center justify-center gap-2"
          >
            <ShoppingBag size={18} />
            Continue Shopping
          </Link>

        </div>

      </div>

    </div>
  );
}