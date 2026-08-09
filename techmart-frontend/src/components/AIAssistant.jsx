import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bot,
  X,
  Send,
  Sparkles,
  ShoppingCart,
  Heart,
  ChevronRight,
  GitCompare,
} from "lucide-react";

import productsData from "../data/products.json";
import { formatINR } from "../utils/format";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      text: "Hi! I'm TechMart AI 👋",
    },
    {
      id: 2,
      type: "bot",
      text: "I can help you find laptops, mobiles and other products.",
    },
  ]);

  const messagesEndRef = useRef(null);

  const { addItem } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  /*
  |--------------------------------------------------------------------------
  | PRODUCTS
  |--------------------------------------------------------------------------
  */

  const products = useMemo(() => {
    if (Array.isArray(productsData)) {
      return productsData;
    }

    if (Array.isArray(productsData.products)) {
      return productsData.products;
    }

    return [];
  }, []);

  /*
  |--------------------------------------------------------------------------
  | AUTO SCROLL
  |--------------------------------------------------------------------------
  */

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, typing]);

  /*
  |--------------------------------------------------------------------------
  | ADD MESSAGE
  |--------------------------------------------------------------------------
  */

  const addMessage = (type, text, productResults = []) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now() + Math.random(),
        type,
        text,
        products: productResults,
      },
    ]);
  };

  /*
  |--------------------------------------------------------------------------
  | NORMALIZE
  |--------------------------------------------------------------------------
  */

  const normalize = (value) =>
    String(value || "").toLowerCase().trim();

  /*
  |--------------------------------------------------------------------------
  | PRODUCT SEARCH TEXT
  |--------------------------------------------------------------------------
  */

  const getProductText = (product) => {
    return [
      product.name,
      product.brand,
      product.category,
      product.type,
      ...(product.tags || []),
      product.description,
      product.specs?.ram,
      product.specs?.storage,
      product.specs?.battery,
      product.specs?.processor,
      product.specs?.display,
      product.specs?.camera,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
  };

  /*
  |--------------------------------------------------------------------------
  | EXTRACT MAX BUDGET
  |--------------------------------------------------------------------------
  */

  const extractBudget = (text) => {
    const cleaned = text
      .toLowerCase()
      .replace(/,/g, "");

    const match = cleaned.match(
      /(?:under|below|less than|max|maximum|within|upto|up to)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*(k|thousand|lakh)?/
    );

    if (!match) return null;

    let amount = Number(match[1]);

    if (
      match[2] === "k" ||
      match[2] === "thousand"
    ) {
      amount *= 1000;
    }

    if (match[2] === "lakh") {
      amount *= 100000;
    }

    return amount;
  };

  /*
  |--------------------------------------------------------------------------
  | EXTRACT MINIMUM PRICE
  |--------------------------------------------------------------------------
  */

  const extractMinimumPrice = (text) => {
    const cleaned = text
      .toLowerCase()
      .replace(/,/g, "");

    const match = cleaned.match(
      /(?:above|over|more than|minimum|min)\s*(?:₹|rs\.?|inr)?\s*(\d+(?:\.\d+)?)\s*(k|thousand|lakh)?/
    );

    if (!match) return null;

    let amount = Number(match[1]);

    if (
      match[2] === "k" ||
      match[2] === "thousand"
    ) {
      amount *= 1000;
    }

    if (match[2] === "lakh") {
      amount *= 100000;
    }

    return amount;
  };

  /*
  |--------------------------------------------------------------------------
  | DETECT CATEGORY
  |--------------------------------------------------------------------------
  */

  const detectCategory = (text) => {
    const value = normalize(text);

    if (
      value.includes("laptop") ||
      value.includes("notebook") ||
      value.includes("gaming laptop")
    ) {
      return "laptop";
    }

    if (
      value.includes("mobile") ||
      value.includes("phone") ||
      value.includes("smartphone")
    ) {
      return "mobile";
    }

    if (
      value.includes("tablet") ||
      value.includes("ipad")
    ) {
      return "tablet";
    }

    return null;
  };

  /*
  |--------------------------------------------------------------------------
  | CATEGORY FILTER
  |--------------------------------------------------------------------------
  */

  const getCategoryProducts = (list, category) => {
    if (!category) return list;

    return list.filter((product) => {
      const text = getProductText(product);

      return text.includes(category);
    });
  };

  /*
  |--------------------------------------------------------------------------
  | PRICE FILTER
  |--------------------------------------------------------------------------
  */

  const getBudgetProducts = (
    list,
    maxPrice,
    minPrice
  ) => {
    return list.filter((product) => {
      const price = Number(product.price);

      if (!Number.isFinite(price)) {
        return false;
      }

      if (
        maxPrice !== null &&
        price > maxPrice
      ) {
        return false;
      }

      if (
        minPrice !== null &&
        price < minPrice
      ) {
        return false;
      }

      return true;
    });
  };

  /*
  |--------------------------------------------------------------------------
  | PRODUCT RECOMMENDATIONS
  |--------------------------------------------------------------------------
  */

  const getRecommendedProducts = (text) => {
    const value = normalize(text);

    let results = [...products];

    const category = detectCategory(value);

    const maxPrice = extractBudget(value);
    const minPrice = extractMinimumPrice(value);

    /*
     * Category
     */

    if (category) {
      results = getCategoryProducts(
        results,
        category
      );
    }

    /*
     * Budget
     */

    if (
      maxPrice !== null ||
      minPrice !== null
    ) {
      results = getBudgetProducts(
        results,
        maxPrice,
        minPrice
      );
    }

    /*
     * Gaming
     */

    if (
      value.includes("gaming") ||
      value.includes("gamer")
    ) {
      results = results.filter((product) => {
        const productText =
          getProductText(product);

        return (
          productText.includes("gaming") ||
          productText.includes("rtx") ||
          productText.includes("gtx") ||
          productText.includes("gpu")
        );
      });
    }

    /*
     * New / Latest
     */

    if (
      value.includes("new") ||
      value.includes("latest")
    ) {
      const newProducts = results.filter(
        (product) =>
          product.tags?.includes("new")
      );

      if (newProducts.length > 0) {
        results = newProducts;
      }
    }

    /*
     * Cheap / Budget
     */

    if (
      value.includes("cheap") ||
      value.includes("budget") ||
      value.includes("affordable")
    ) {
      results.sort(
        (a, b) =>
          Number(a.price) -
          Number(b.price)
      );
    }

    /*
     * Best / Top
     */

    if (
      value.includes("best") ||
      value.includes("top") ||
      value.includes("recommended")
    ) {
      results.sort(
        (a, b) =>
          Number(b.rating || 0) -
          Number(a.rating || 0)
      );
    }

    return results.slice(0, 4);
  };

  /*
  |--------------------------------------------------------------------------
  | AI RESPONSE
  |--------------------------------------------------------------------------
  */

  const generateResponse = (text) => {
    const value = normalize(text);

    /*
     * Greeting
     */

    if (
      value === "hi" ||
      value === "hello" ||
      value === "hey" ||
      value.includes("hello ai")
    ) {
      return {
        text:
          "Hello 👋 What are you looking for today?",
        products: [],
      };
    }

    /*
     * Help
     */

    if (
      value.includes("help") ||
      value.includes("what can you do")
    ) {
      return {
        text:
          "I can help you find products by category, budget, gaming needs, ratings and more. Try asking: “gaming laptop under ₹60000”.",
        products: [],
      };
    }

    /*
     * Cart
     */

    if (
      value.includes("cart") ||
      value.includes("shopping cart")
    ) {
      return {
        text:
          "You can manage your products in your shopping cart. I can also help you find products to add.",
        products: [],
      };
    }

    /*
     * Wishlist
     */

    if (
      value.includes("wishlist") ||
      value.includes("favorite")
    ) {
      return {
        text:
          "You can save your favorite products using the ❤️ button on each product card.",
        products: [],
      };
    }

    /*
     * Compare
     */

    if (
      value.includes("compare") ||
      value.includes("comparison")
    ) {
      return {
        text:
          "Sure! You can compare up to 3 products side by side.",
        products: [],
      };
    }

    /*
     * Product Search
     */

    const results =
      getRecommendedProducts(value);

    if (results.length > 0) {
      let responseText =
        "I found some products that may be a good match for you 👇";

      if (extractBudget(value) !== null) {
        responseText =
          "Here are some products within your budget 👇";
      }

      if (
        value.includes("gaming") &&
        detectCategory(value) === "laptop"
      ) {
        responseText =
          "Here are some gaming laptops that may be suitable 👇";
      }

      return {
        text: responseText,
        products: results,
      };
    }

    /*
     * No Result
     */

    return {
      text:
        "I couldn't find an exact match. Try something like “laptop under ₹70000”, “gaming laptop”, or “best mobile”.",
      products: [],
    };
  };

  /*
  |--------------------------------------------------------------------------
  | SEND MESSAGE
  |--------------------------------------------------------------------------
  */

  const sendMessage = (customText = null) => {
    const text =
      customText || input.trim();

    if (!text || typing) return;

    addMessage("user", text);

    setInput("");
    setTyping(true);

    const delay =
      700 +
      Math.floor(Math.random() * 500);

    setTimeout(() => {
      const response =
        generateResponse(text);

      setTyping(false);

      addMessage(
        "bot",
        response.text,
        response.products
      );
    }, delay);
  };

  /*
  |--------------------------------------------------------------------------
  | QUICK ACTIONS
  |--------------------------------------------------------------------------
  */

  const quickActions = [
    "Best laptop",
    "Gaming laptop",
    "Laptop under ₹60000",
    "Best mobile",
  ];

  /*
  |--------------------------------------------------------------------------
  | ADD TO CART
  |--------------------------------------------------------------------------
  */

  const handleAddToCart = (product) => {
    addItem(product, 1);
  };

  /*
  |--------------------------------------------------------------------------
  | WISHLIST
  |--------------------------------------------------------------------------
  */

  const handleWishlist = (product) => {
    toggleWishlist(product);
  };

  return (
    <>
      {/* =========================================================
          FLOATING AI BUTTON
      ========================================================= */}

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open AI Assistant"
          className="fixed bottom-6 right-6 z-[100] group"
        >
          {/* Glow */}

          <span className="absolute inset-0 rounded-full bg-[#63D69B]/20 blur-xl animate-pulse" />

          {/* Pulse */}

          <span className="absolute -top-1 -right-1 z-20 w-3 h-3 rounded-full bg-[#63D69B] animate-ping" />

          <span className="absolute -top-1 -right-1 z-30 w-3 h-3 rounded-full bg-[#63D69B]" />

          {/* Button */}

          <span
            className="
              relative
              flex
              items-center
              justify-center
              w-16
              h-16
              rounded-full
              bg-[#0B0B0B]
              border
              border-[#2C5E47]
              shadow-[0_10px_35px_rgba(0,0,0,.55)]
              transition-all
              duration-300
              group-hover:scale-110
              group-hover:border-[#63D69B]
              group-hover:shadow-[0_0_35px_rgba(99,214,155,.25)]
              animate-[float_3s_ease-in-out_infinite]
            "
          >
            <span className="absolute inset-2 rounded-full bg-[#11251B] border border-[#1F3A2D]" />

            <Bot
              size={29}
              strokeWidth={1.8}
              className="relative z-10 text-[#63D69B] transition-transform duration-300 group-hover:rotate-6"
            />

            <Sparkles
              size={13}
              className="absolute top-3 right-3 z-20 text-white animate-pulse"
            />
          </span>
        </button>
      )}

      {/* =========================================================
          AI CHAT
      ========================================================= */}

      {open && (
        <div
          className="
            fixed
            bottom-5
            right-5
            z-[100]
            w-[calc(100vw-40px)]
            max-w-[390px]
            h-[600px]
            max-h-[calc(100vh-40px)]
            flex
            flex-col
            overflow-hidden
            rounded-3xl
            bg-[#080808]
            border
            border-[#1F3A2D]
            shadow-[0_25px_80px_rgba(0,0,0,.7)]
          "
        >
          {/* =====================================================
              HEADER
          ===================================================== */}

          <div className="shrink-0 bg-[#0B0B0B] border-b border-[#1F3A2D] p-4">

            <div className="flex items-center justify-between">

              <div className="flex items-center gap-3">

                <div className="relative w-11 h-11 rounded-xl bg-[#11251B] border border-[#2C5E47] flex items-center justify-center">

                  <Bot
                    size={23}
                    className="text-[#63D69B]"
                  />

                  <span className="absolute -right-1 -bottom-1 w-3 h-3 rounded-full bg-[#63D69B] border-2 border-[#0B0B0B]" />

                </div>

                <div>
                  <h3 className="font-display font-bold text-white">
                    TechMart AI
                  </h3>

                  <p className="text-xs text-[#63D69B]">
                    Shopping Assistant
                  </p>
                </div>

              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-9 h-9 rounded-lg bg-[#101010] border border-[#1F3A2D] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#13251D] transition"
              >
                <X size={18} />
              </button>

            </div>

            {/* =================================================
                COMPARE BUTTON
            ================================================= */}
<Link
  to="/compare"
  onClick={() => setOpen(false)}
  className="
    mt-4
    w-full
    flex
    items-center
    gap-2
    px-3
    py-2
    rounded-lg
    bg-[#63D69B]/10
    border
    border-[#63D69B]/20
    text-[#63D69B]
    hover:bg-[#1F5D43]
    hover:text-white
    hover:border-[#63D69B]
    transition-all
  "
>
  <div className="w-8 h-8 rounded-lg bg-[#11251B] border border-[#2C5E47] flex items-center justify-center">
    <GitCompare size={16} />
  </div>

  <div className="text-left flex-1">
    <p className="font-semibold text-xs">
      Compare Products
    </p>

    <p className="text-[10px] opacity-70">
      Compare up to 3 products
    </p>
  </div>

  <ChevronRight size={15} />
</Link>
          </div>

          {/* =====================================================
              MESSAGES
          ===================================================== */}

          <div className="flex-1 overflow-y-auto p-4 space-y-4">

            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.type === "user"
                    ? "flex justify-end"
                    : "flex justify-start"
                }
              >

                <div
                  className={
                    message.type === "user"
                      ? "max-w-[82%] rounded-2xl rounded-br-md bg-[#1F5D43] text-white px-4 py-3 text-sm"
                      : "max-w-[92%] rounded-2xl rounded-bl-md bg-[#101010] border border-[#1F3A2D] text-gray-200 px-4 py-3 text-sm"
                  }
                >

                  {/* Bot Label */}

                  {message.type === "bot" && (
                    <div className="flex items-center gap-2 mb-2 text-[#63D69B]">

                      <Bot size={14} />

                      <span className="text-xs font-semibold">
                        TechMart AI
                      </span>

                    </div>
                  )}

                  <p className="leading-relaxed">
                    {message.text}
                  </p>

                  {/* =================================================
                      RECOMMENDED PRODUCTS
                  ================================================= */}

                  {message.products?.length > 0 && (
                    <div className="mt-4 space-y-3">

                      {message.products.map(
                        (product) => (
                          <div
                            key={product.id}
                            className="overflow-hidden rounded-xl bg-[#080808] border border-[#1F3A2D]"
                          >

                            {/* Product */}

                            <Link
                              to={`/product/${product.id}`}
                              onClick={() =>
                                setOpen(false)
                              }
                              className="flex gap-3 p-2.5 hover:bg-[#11251B] transition"
                            >

                              <img
                                src={product.image}
                                alt={product.name}
                                className="w-16 h-16 rounded-lg object-cover bg-[#101010]"
                              />

                              <div className="min-w-0 flex-1">

                                <p className="text-[10px] uppercase tracking-wider text-gray-500">
                                  {product.brand}
                                </p>

                                <h4 className="text-sm font-semibold text-white truncate mt-1">
                                  {product.name}
                                </h4>

                                <div className="flex items-center gap-2 mt-1">

                                  <span className="text-[#63D69B] font-bold text-sm">
                                    {formatINR(
                                      product.price
                                    )}
                                  </span>

                                  {product.rating && (
                                    <span className="text-xs text-gray-500">
                                      ⭐{" "}
                                      {product.rating}
                                    </span>
                                  )}

                                </div>

                              </div>

                              <ChevronRight
                                size={17}
                                className="shrink-0 text-gray-500 self-center"
                              />

                            </Link>

                            {/* Product Actions */}

                            <div className="flex gap-2 px-2.5 pb-2.5">

                              {/* Cart */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleAddToCart(
                                    product
                                  )
                                }
                                className="
                                  flex-1
                                  flex
                                  items-center
                                  justify-center
                                  gap-1.5
                                  rounded-lg
                                  bg-[#1F5D43]
                                  hover:bg-[#2FA36B]
                                  text-white
                                  text-xs
                                  font-semibold
                                  py-2
                                  transition
                                "
                              >

                                <ShoppingCart
                                  size={14}
                                />

                                Cart

                              </button>

                              {/* Wishlist */}

                              <button
                                type="button"
                                onClick={() =>
                                  handleWishlist(
                                    product
                                  )
                                }
                                className={`
                                  w-9
                                  rounded-lg
                                  border
                                  flex
                                  items-center
                                  justify-center
                                  transition
                                  ${
                                    isWishlisted(
                                      product.id
                                    )
                                      ? "bg-red-500 border-red-500 text-white"
                                      : "bg-[#101010] border-[#1F3A2D] text-gray-400 hover:text-red-400 hover:border-red-500"
                                  }
                                `}
                                aria-label="Wishlist"
                              >

                                <Heart
                                  size={15}
                                  fill={
                                    isWishlisted(
                                      product.id
                                    )
                                      ? "currentColor"
                                      : "none"
                                  }
                                />

                              </button>

                            </div>

                          </div>
                        )
                      )}

                    </div>
                  )}

                </div>

              </div>
            ))}

            {/* =====================================================
                TYPING
            ===================================================== */}

            {typing && (
              <div className="flex justify-start">

                <div className="rounded-2xl rounded-bl-md bg-[#101010] border border-[#1F3A2D] px-4 py-3">

                  <div className="flex items-center gap-1">

                    <span className="w-2 h-2 rounded-full bg-[#63D69B] animate-bounce" />

                    <span
                      className="w-2 h-2 rounded-full bg-[#63D69B] animate-bounce"
                      style={{
                        animationDelay: "150ms",
                      }}
                    />

                    <span
                      className="w-2 h-2 rounded-full bg-[#63D69B] animate-bounce"
                      style={{
                        animationDelay: "300ms",
                      }}
                    />

                  </div>

                </div>

              </div>
            )}

            <div ref={messagesEndRef} />

          </div>

          {/* =====================================================
              QUICK ACTIONS
          ===================================================== */}

          <div className="shrink-0 px-3 pb-2">

            <div className="flex gap-2 overflow-x-auto pb-1">

              {quickActions.map(
                (action) => (
                  <button
                    key={action}
                    type="button"
                    onClick={() =>
                      sendMessage(action)
                    }
                    disabled={typing}
                    className="
                      shrink-0
                      rounded-full
                      bg-[#101010]
                      border
                      border-[#1F3A2D]
                      text-gray-300
                      hover:text-[#63D69B]
                      hover:border-[#2C5E47]
                      px-3
                      py-1.5
                      text-xs
                      transition
                    "
                  >
                    {action}
                  </button>
                )
              )}

            </div>

          </div>

          {/* =====================================================
              INPUT
          ===================================================== */}

          <div className="shrink-0 p-3 bg-[#0B0B0B] border-t border-[#1F3A2D]">

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="flex items-center gap-2"
            >

              <input
                type="text"
                value={input}
                onChange={(e) =>
                  setInput(e.target.value)
                }
                placeholder="Ask about products..."
                disabled={typing}
                className="
                  flex-1
                  min-w-0
                  bg-[#101010]
                  border
                  border-[#1F3A2D]
                  rounded-xl
                  px-4
                  py-3
                  text-sm
                  text-white
                  placeholder:text-gray-600
                  outline-none
                  focus:border-[#2C5E47]
                  transition
                "
              />

              <button
                type="submit"
                disabled={
                  !input.trim() || typing
                }
                className="
                  shrink-0
                  w-11
                  h-11
                  rounded-xl
                  bg-[#1F5D43]
                  hover:bg-[#2FA36B]
                  disabled:opacity-40
                  disabled:cursor-not-allowed
                  text-white
                  flex
                  items-center
                  justify-center
                  transition
                "
              >
                <Send size={18} />
              </button>

            </form>

          </div>

        </div>
      )}
    </>
  );
}