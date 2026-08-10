import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CreditCard,
  Smartphone,
  Building2,
  Banknote,
  Wallet,
  Lock,
  CheckCircle2,
  ShoppingBag,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { formatINR } from "../utils/format";

export default function Payment() {
  const navigate = useNavigate();

  const { items, count, subtotal } = useCart();

  const [paymentMethod, setPaymentMethod] =
    useState("card");

  const [loading, setLoading] = useState(false);

  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    cardName: "",
    expiry: "",
    cvv: "",

    upiId: "",

    bank: "",

    wallet: "",
  });

  /* =========================================
     EMPTY CART
  ========================================= */

  if (!items || items.length === 0) {
    return (
      <div className="min-h-screen bg-[#080808] text-white px-4 py-16">

        <div className="max-w-2xl mx-auto text-center">

          <div className="w-20 h-20 mx-auto rounded-2xl bg-[#11251B] border border-[#2C5E47] flex items-center justify-center">
            <ShoppingBag
              size={36}
              className="text-[#63D69B]"
            />
          </div>

          <h1 className="mt-7 text-3xl font-bold">
            Your Cart is Empty
          </h1>

          <p className="mt-3 text-gray-500">
            Add some products before continuing to payment.
          </p>

          <Link
            to="/"
            className="inline-flex items-center gap-2 mt-7 rounded-xl bg-[#1F5D43] hover:bg-[#2FA36B] px-6 py-3 font-semibold transition"
          >
            <ArrowLeft size={18} />
            Browse Products
          </Link>

        </div>

      </div>
    );
  }

  /* =========================================
     PAYMENT METHODS
  ========================================= */

  const methods = [
    {
      id: "card",
      title: "Credit / Debit Card",
      description: "Visa, Mastercard, RuPay",
      icon: CreditCard,
    },
    {
      id: "upi",
      title: "UPI",
      description: "Google Pay, PhonePe, Paytm",
      icon: Smartphone,
    },
    {
      id: "netbanking",
      title: "Net Banking",
      description: "All major banks",
      icon: Building2,
    },
    {
      id: "cod",
      title: "Cash on Delivery",
      description: "Pay when your order arrives",
      icon: Banknote,
    },
    {
      id: "wallet",
      title: "Wallet",
      description: "Paytm, Amazon Pay and more",
      icon: Wallet,
    },
  ];

  /* =========================================
     HANDLE INPUT
  ========================================= */

  const handleChange = (e) => {
    const { name, value } = e.target;

    setPaymentData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* =========================================
     CARD NUMBER FORMAT
  ========================================= */

  const handleCardNumber = (e) => {
    let value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 16);

    value = value.replace(
      /(\d{4})(?=\d)/g,
      "$1 "
    );

    setPaymentData((prev) => ({
      ...prev,
      cardNumber: value,
    }));
  };

  /* =========================================
     EXPIRY FORMAT
  ========================================= */

  const handleExpiry = (e) => {
    let value = e.target.value
      .replace(/\D/g, "")
      .slice(0, 4);

    if (value.length >= 3) {
      value =
        value.slice(0, 2) +
        "/" +
        value.slice(2);
    }

    setPaymentData((prev) => ({
      ...prev,
      expiry: value,
    }));
  };

  /* =========================================
     VALIDATION
  ========================================= */

  const validatePayment = () => {
    if (paymentMethod === "card") {
      if (
        paymentData.cardNumber.replace(/\s/g, "")
          .length !== 16
      ) {
        alert("Please enter a valid 16-digit card number.");
        return false;
      }

      if (!paymentData.cardName.trim()) {
        alert("Please enter the card holder name.");
        return false;
      }

      if (paymentData.expiry.length !== 5) {
        alert("Please enter a valid expiry date.");
        return false;
      }

      if (paymentData.cvv.length !== 3) {
        alert("Please enter a valid CVV.");
        return false;
      }
    }

    if (paymentMethod === "upi") {
      if (!paymentData.upiId.trim()) {
        alert("Please enter your UPI ID.");
        return false;
      }
    }

    if (paymentMethod === "netbanking") {
      if (!paymentData.bank) {
        alert("Please select your bank.");
        return false;
      }
    }

    if (paymentMethod === "wallet") {
      if (!paymentData.wallet) {
        alert("Please select a wallet.");
        return false;
      }
    }

    return true;
  };

  /* =========================================
     PAYMENT SUBMIT
  ========================================= */

  const handlePayment = (e) => {
    e.preventDefault();

    if (!validatePayment()) {
      return;
    }

    setLoading(true);

    /*
     * FRONTEND DEMO ONLY
     *
     * No real payment is processed.
     */

    setTimeout(() => {
      setLoading(false);

      navigate("/order-success", {
        state: {
          paymentMethod,
          amount: subtotal,
        },
      });
    }, 1500);
  };

  /* =========================================
     PAYMENT FORM
  ========================================= */

  const renderPaymentForm = () => {
    if (paymentMethod === "card") {
      return (
        <div className="space-y-5">

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Card Number
            </label>

            <div className="relative">

              <CreditCard
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-600"
              />

              <input
                type="text"
                name="cardNumber"
                value={paymentData.cardNumber}
                onChange={handleCardNumber}
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                className="payment-input pl-11"
              />

            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Card Holder Name
            </label>

            <input
              type="text"
              name="cardName"
              value={paymentData.cardName}
              onChange={handleChange}
              placeholder="Enter name on card"
              className="payment-input"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                Expiry Date
              </label>

              <input
                type="text"
                name="expiry"
                value={paymentData.expiry}
                onChange={handleExpiry}
                placeholder="MM/YY"
                inputMode="numeric"
                className="payment-input"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-2">
                CVV
              </label>

              <input
                type="password"
                name="cvv"
                value={paymentData.cvv}
                onChange={(e) =>
                  setPaymentData((prev) => ({
                    ...prev,
                    cvv: e.target.value
                      .replace(/\D/g, "")
                      .slice(0, 3),
                  }))
                }
                placeholder="•••"
                inputMode="numeric"
                className="payment-input"
              />
            </div>

          </div>

          <div className="flex items-center gap-2 text-xs text-gray-500">
            <Lock size={14} />
            Your payment information is protected.
          </div>

        </div>
      );
    }

    if (paymentMethod === "upi") {
      return (
        <div className="space-y-5">

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              UPI ID
            </label>

            <input
              type="text"
              name="upiId"
              value={paymentData.upiId}
              onChange={handleChange}
              placeholder="example@upi"
              className="payment-input"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">

            {["Google Pay", "PhonePe", "Paytm"].map(
              (name) => (
                <div
                  key={name}
                  className="rounded-xl border border-[#1F3A2D] bg-[#101010] p-3 text-center"
                >
                  <Smartphone
                    size={20}
                    className="mx-auto text-[#63D69B]"
                  />

                  <p className="text-xs text-gray-400 mt-2">
                    {name}
                  </p>
                </div>
              )
            )}

          </div>

        </div>
      );
    }

    if (paymentMethod === "netbanking") {
      return (
        <div>

          <label className="block text-sm text-gray-400 mb-2">
            Select Your Bank
          </label>

          <select
            name="bank"
            value={paymentData.bank}
            onChange={handleChange}
            className="payment-input appearance-none"
          >
            <option value="">
              Select bank
            </option>

            <option value="sbi">
              State Bank of India
            </option>

            <option value="hdfc">
              HDFC Bank
            </option>

            <option value="icici">
              ICICI Bank
            </option>

            <option value="axis">
              Axis Bank
            </option>

            <option value="kotak">
              Kotak Mahindra Bank
            </option>

          </select>

        </div>
      );
    }

    if (paymentMethod === "wallet") {
      return (
        <div>

          <label className="block text-sm text-gray-400 mb-3">
            Select Wallet
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

            {[
              "Paytm",
              "Amazon Pay",
              "Mobikwik",
            ].map((wallet) => (

              <button
                type="button"
                key={wallet}
                onClick={() =>
                  setPaymentData((prev) => ({
                    ...prev,
                    wallet,
                  }))
                }
                className={`rounded-xl border p-4 text-sm transition ${
                  paymentData.wallet === wallet
                    ? "border-[#63D69B] bg-[#11251B] text-[#63D69B]"
                    : "border-[#1F3A2D] bg-[#101010] text-gray-400 hover:border-[#2C5E47]"
                }`}
              >
                <Wallet
                  size={20}
                  className="mx-auto mb-2"
                />

                {wallet}

              </button>

            ))}

          </div>

        </div>
      );
    }

    /* COD */

    return (
      <div className="rounded-2xl border border-[#2C5E47] bg-[#11251B] p-5">

        <div className="flex items-start gap-4">

          <div className="w-11 h-11 rounded-xl bg-[#1F5D43] flex items-center justify-center shrink-0">
            <Banknote
              size={22}
              className="text-white"
            />
          </div>

          <div>
            <h3 className="font-semibold text-white">
              Cash on Delivery
            </h3>

            <p className="text-sm text-gray-500 mt-1">
              Pay in cash when your order is delivered.
            </p>
          </div>

        </div>

      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white px-4 py-10 md:px-8">

      <style>{`
        .payment-input {
          width: 100%;
          background: #101010;
          border: 1px solid #1F3A2D;
          border-radius: 12px;
          padding: 13px 15px;
          color: white;
          outline: none;
          transition: all .2s ease;
        }

        .payment-input:focus {
          border-color: #2C5E47;
          box-shadow: 0 0 0 3px rgba(99,214,155,.06);
        }

        .payment-input::placeholder {
          color: #555;
        }

        .payment-input option {
          background: #101010;
          color: white;
        }
      `}</style>

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="mb-8">

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#63D69B] transition"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

          <div className="mt-6">

            <p className="text-[#63D69B] text-xs uppercase tracking-[4px] font-semibold">
              Secure Checkout
            </p>

            <h1 className="mt-2 text-3xl md:text-4xl font-bold">
              Payment
            </h1>

            <p className="mt-2 text-gray-500">
              Choose your preferred payment method.
            </p>

          </div>

        </div>

        {/* MAIN */}

        <form onSubmit={handlePayment}>

          <div className="grid lg:grid-cols-[1fr_380px] gap-6">

            {/* LEFT */}

            <div className="rounded-3xl bg-[#0B0B0B] border border-[#1F3A2D] overflow-hidden">

              <div className="p-6 md:p-8">

                <h2 className="text-xl font-bold">
                  Payment Method
                </h2>

                <p className="text-sm text-gray-500 mt-1">
                  Select how you want to pay.
                </p>

                {/* METHODS */}

                <div className="grid sm:grid-cols-2 gap-3 mt-6">

                  {methods.map((method) => {

                    const Icon = method.icon;

                    const selected =
                      paymentMethod === method.id;

                    return (
                      <button
                        type="button"
                        key={method.id}
                        onClick={() =>
                          setPaymentMethod(method.id)
                        }
                        className={`relative text-left rounded-2xl border p-4 transition-all ${
                          selected
                            ? "bg-[#11251B] border-[#63D69B]"
                            : "bg-[#101010] border-[#1F3A2D] hover:border-[#2C5E47]"
                        }`}
                      >

                        {selected && (
                          <CheckCircle2
                            size={18}
                            className="absolute top-4 right-4 text-[#63D69B]"
                          />
                        )}

                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            selected
                              ? "bg-[#1F5D43]"
                              : "bg-[#181818]"
                          }`}
                        >
                          <Icon
                            size={19}
                            className={
                              selected
                                ? "text-[#63D69B]"
                                : "text-gray-500"
                            }
                          />
                        </div>

                        <h3 className="mt-3 text-sm font-semibold text-white">
                          {method.title}
                        </h3>

                        <p className="text-xs text-gray-600 mt-1">
                          {method.description}
                        </p>

                      </button>
                    );
                  })}

                </div>

                {/* FORM */}

                <div className="mt-8 pt-7 border-t border-[#1F3A2D]">

                  <h3 className="text-lg font-semibold mb-5">
                    {methods.find(
                      (m) => m.id === paymentMethod
                    )?.title}
                  </h3>

                  {renderPaymentForm()}

                </div>

              </div>

            </div>

            {/* RIGHT */}

            <div className="lg:sticky lg:top-6 h-fit">

              <div className="rounded-3xl bg-[#0B0B0B] border border-[#1F3A2D] overflow-hidden">

                <div className="p-6 border-b border-[#1F3A2D]">

                  <h2 className="text-xl font-bold">
                    Order Summary
                  </h2>

                  <p className="text-sm text-gray-500 mt-1">
                    {count} item{count !== 1 ? "s" : ""}
                  </p>

                </div>

                {/* PRODUCTS */}

                <div className="p-5 space-y-4 max-h-[350px] overflow-y-auto">

                  {items.map((item) => (

                    <div
                      key={item.id}
                      className="flex gap-3"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover bg-[#101010]"
                      />

                      <div className="min-w-0 flex-1">

                        <h3 className="text-sm font-semibold text-white line-clamp-2">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-600 mt-1">
                          Qty: {item.qty}
                        </p>

                        <p className="text-sm text-[#63D69B] font-semibold mt-1">
                          {formatINR(
                            item.price * item.qty
                          )}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

                {/* TOTAL */}

                <div className="p-6 border-t border-[#1F3A2D] space-y-3">

                  <div className="flex justify-between text-sm">

                    <span className="text-gray-500">
                      Subtotal
                    </span>

                    <span>
                      {formatINR(subtotal)}
                    </span>

                  </div>

                  <div className="flex justify-between text-sm">

                    <span className="text-gray-500">
                      Delivery
                    </span>

                    <span className="text-[#63D69B]">
                      FREE
                    </span>

                  </div>

                  <div className="border-t border-[#1F3A2D] pt-4 flex justify-between">

                    <span className="font-semibold">
                      Total
                    </span>

                    <span className="text-xl font-bold text-[#63D69B]">
                      {formatINR(subtotal)}
                    </span>

                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full mt-3 rounded-xl bg-[#1F5D43] hover:bg-[#2FA36B] disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 font-semibold transition flex items-center justify-center gap-2"
                  >

                    {loading ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock size={17} />
                        Pay {formatINR(subtotal)}
                      </>
                    )}

                  </button>

                  <p className="text-center text-[11px] text-gray-600 pt-2">
                    Frontend demo — no real payment will be charged.
                  </p>

                </div>

              </div>

            </div>

          </div>

        </form>

      </div>

    </div>
  );
}