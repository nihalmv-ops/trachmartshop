import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  ShoppingCart,
  Search,
  Cpu,
  Heart,
  User,
  LogOut,
  Edit3,
} from "lucide-react";

import siteConfig from "../data/siteConfig.json";
import productsData from "../data/products.json";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchRef = useRef(null);
  const searchInputRef = useRef(null);

  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, isLoggedIn, logout } = useAuth();

  /* =========================================
     PRODUCTS
  ========================================== */

  const products = Array.isArray(productsData)
    ? productsData
    : Array.isArray(productsData?.products)
    ? productsData.products
    : [];

  /* =========================================
     LOGOUT
  ========================================== */

  function handleLogout() {
    setProfileOpen(false);
    setOpen(false);
    setSearchOpen(false);
    setSearchQuery("");

    logout();
  }

  /* =========================================
     SEARCH RESULTS
  ========================================== */

  const filteredProducts =
    searchQuery.trim().length === 0
      ? []
      : products
          .filter((product) => {
            const query = searchQuery.toLowerCase().trim();

            const searchableText = [
              product.name,
              product.brand,
              product.category,
              product.type,
              product.description,
              ...(product.tags || []),
              product.specs?.ram,
              product.specs?.storage,
              product.specs?.battery,
              product.specs?.processor,
              product.specs?.display,
            ]
              .filter(Boolean)
              .join(" ")
              .toLowerCase();

            return searchableText.includes(query);
          })
          .slice(0, 6);

  /* =========================================
     OPEN SEARCH
  ========================================== */

  function handleSearchOpen() {
    setSearchOpen(true);
    setProfileOpen(false);
    setOpen(false);

    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 100);
  }

  /* =========================================
     CLOSE SEARCH
  ========================================== */

  function handleSearchClose() {
    setSearchOpen(false);
    setSearchQuery("");
  }

  /* =========================================
     CLOSE SEARCH OUTSIDE
  ========================================== */

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        handleSearchClose();
      }
    }

    if (searchOpen) {
      document.addEventListener(
        "mousedown",
        handleClickOutside
      );
    }

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, [searchOpen]);

  /* =========================================
     ESCAPE SEARCH
  ========================================== */

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        handleSearchClose();
        setProfileOpen(false);
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  /* =========================================
     CLOSE MOBILE MENU ON DESKTOP
  ========================================== */

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-xl border-b border-[#1F3A2D] shadow-[0_8px_30px_rgba(0,0,0,.55)]">

      {/* =========================================
          MAIN NAVBAR
      ========================================== */}

      <div className="container-shell">

        <div className="flex items-center justify-between min-h-20 gap-3">

          {/* =====================================
              LOGO
          ====================================== */}

          <Link
            to="/"
            onClick={() => {
              setOpen(false);
              setProfileOpen(false);
              handleSearchClose();
            }}
            className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0"
          >
            <div className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#11251B] border border-[#2C5E47] shadow-lg shrink-0">
              <Cpu
                size={21}
                className="text-[#63D69B]"
              />
            </div>

            <h2 className="font-display text-lg sm:text-xl xl:text-2xl font-bold text-white truncate max-w-[120px] sm:max-w-[170px] xl:max-w-none">
              {siteConfig.siteName}
            </h2>
          </Link>

          {/* =====================================
              DESKTOP MENU
              
              IMPORTANT:
              md:flex = visible from 768px
              This fixes laptop visibility.
          ====================================== */}

          <nav className="hidden md:flex items-center justify-center gap-1 lg:gap-2 flex-1 min-w-0">

            {siteConfig.nav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `px-2.5 lg:px-3 xl:px-4 py-2 rounded-xl font-medium text-sm lg:text-[15px] whitespace-nowrap transition-all duration-300 ${
                    isActive
                      ? "bg-[#1F5D43] text-white shadow-lg"
                      : "text-gray-300 hover:bg-[#13251D] hover:text-[#63D69B]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

          </nav>

          {/* =====================================
              RIGHT ACTIONS
          ====================================== */}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">

            {/* SEARCH */}

            <button
              type="button"
              onClick={handleSearchOpen}
              className="flex w-10 h-10 sm:w-11 sm:h-11 items-center justify-center rounded-xl bg-[#101010] border border-[#1F3A2D] hover:bg-[#13251D] transition-all"
              aria-label="Search products"
            >
              <Search
                size={19}
                className="text-[#63D69B]"
              />
            </button>

            {/* WISHLIST */}

            <Link
              to="/wishlist"
              onClick={() => {
                setProfileOpen(false);
                handleSearchClose();
                setOpen(false);
              }}
              className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#101010] border border-[#1F3A2D] hover:bg-[#13251D] transition-all"
            >
              <Heart
                size={19}
                className="text-[#63D69B]"
              />

              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* CART */}

            <Link
              to="/cart"
              onClick={() => {
                setProfileOpen(false);
                handleSearchClose();
                setOpen(false);
              }}
              className="relative flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#101010] border border-[#1F3A2D] hover:bg-[#13251D] transition-all"
            >
              <ShoppingCart
                size={19}
                className="text-[#63D69B]"
              />

              {count > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#2FA36B] text-white text-[10px] font-bold flex items-center justify-center shadow-lg">
                  {count}
                </span>
              )}
            </Link>

            {/* PROFILE */}

            <div className="relative">

              <button
                type="button"
                onClick={() => {
                  setProfileOpen(!profileOpen);
                  handleSearchClose();
                  setOpen(false);
                }}
                className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#101010] border border-[#1F3A2D] hover:bg-[#13251D] transition-all overflow-hidden"
                aria-label="Profile menu"
              >
                {isLoggedIn && user?.profileImage ? (
                  <img
                    src={user.profileImage}
                    alt={user.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User
                    size={19}
                    className="text-[#63D69B]"
                  />
                )}
              </button>

              {/* PROFILE DROPDOWN */}

              {profileOpen && (
                <div className="absolute right-0 top-12 sm:top-14 w-64 rounded-2xl bg-[#0B0B0B] border border-[#1F3A2D] shadow-[0_20px_50px_rgba(0,0,0,.65)] overflow-hidden z-[80]">

                  {isLoggedIn ? (
                    <>
                      {/* USER INFO */}

                      <div className="p-4 border-b border-[#1F3A2D]">

                        <div className="flex items-center gap-3">

                          <div className="w-11 h-11 rounded-xl overflow-hidden bg-[#11251B] border border-[#2C5E47] flex items-center justify-center shrink-0">

                            {user?.profileImage ? (
                              <img
                                src={user.profileImage}
                                alt={user.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <User
                                size={20}
                                className="text-[#63D69B]"
                              />
                            )}

                          </div>

                          <div className="min-w-0">

                            <p className="font-semibold text-white truncate">
                              {user?.name}
                            </p>

                            <p className="text-xs text-gray-500 truncate">
                              {user?.email}
                            </p>

                          </div>

                        </div>

                      </div>

                      {/* PROFILE */}

                      <Link
                        to="/profile"
                        onClick={() =>
                          setProfileOpen(false)
                        }
                        className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-[#13251D] hover:text-[#63D69B] transition"
                      >
                        <User size={18} />
                        Profile
                      </Link>

                      {/* EDIT PROFILE */}

                      <Link
                        to="/profile/edit"
                        onClick={() =>
                          setProfileOpen(false)
                        }
                        className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-[#13251D] hover:text-[#63D69B] transition"
                      >
                        <Edit3 size={18} />
                        Edit Profile
                      </Link>

                      {/* LOGOUT */}

                      <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 transition"
                      >
                        <LogOut size={18} />
                        Logout
                      </button>
                    </>
                  ) : (
                    <div className="p-4">

                      <div className="flex items-center gap-3 mb-4">

                        <div className="w-11 h-11 rounded-xl bg-[#11251B] border border-[#2C5E47] flex items-center justify-center shrink-0">

                          <User
                            size={20}
                            className="text-[#63D69B]"
                          />

                        </div>

                        <div>

                          <p className="font-semibold text-white">
                            Welcome
                          </p>

                          <p className="text-xs text-gray-500">
                            Login to your account
                          </p>

                        </div>

                      </div>

                      <Link
                        to="/login"
                        onClick={() =>
                          setProfileOpen(false)
                        }
                        className="flex items-center justify-center w-full rounded-xl bg-[#1F5D43] hover:bg-[#2FA36B] text-white py-3 font-semibold transition"
                      >
                        Login
                      </Link>

                      <Link
                        to="/register"
                        onClick={() =>
                          setProfileOpen(false)
                        }
                        className="flex items-center justify-center w-full mt-2 rounded-xl border border-[#2C5E47] text-[#63D69B] hover:bg-[#11251B] py-3 font-semibold transition"
                      >
                        Create Account
                      </Link>

                    </div>
                  )}

                </div>
              )}

            </div>

            {/* =====================================
                MOBILE / TABLET MENU BUTTON
            ====================================== */}

            <button
              type="button"
              onClick={() => {
                setOpen(!open);
                setProfileOpen(false);
                handleSearchClose();
              }}
              className="md:hidden flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#101010] border border-[#1F3A2D] hover:bg-[#13251D] transition-all"
              aria-label="Toggle menu"
            >
              {open ? (
                <X
                  size={21}
                  className="text-white"
                />
              ) : (
                <Menu
                  size={21}
                  className="text-white"
                />
              )}
            </button>

          </div>

        </div>

      </div>

      {/* =========================================
          SEARCH PANEL
      ========================================== */}

      {searchOpen && (
        <div
          ref={searchRef}
          className="absolute top-full left-0 right-0 z-[70] bg-[#080808] border-t border-[#1F3A2D] border-b border-[#1F3A2D] shadow-[0_20px_50px_rgba(0,0,0,.65)]"
        >

          <div className="container-shell py-3 sm:py-4">

            <div className="relative">

              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#63D69B]"
              />

              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) =>
                  setSearchQuery(e.target.value)
                }
                placeholder="Search laptops, mobiles, tablets..."
                className="w-full bg-[#101010] border border-[#1F3A2D] rounded-xl pl-11 pr-12 py-3 text-sm sm:text-base text-white placeholder:text-gray-600 outline-none focus:border-[#2C5E47]"
              />

              <button
                type="button"
                onClick={handleSearchClose}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:text-white hover:bg-[#13251D] transition"
                aria-label="Close search"
              >
                <X size={17} />
              </button>

            </div>

            {/* SEARCH RESULTS */}

            {searchQuery.trim() && (
              <div className="mt-3 max-h-[60vh] sm:max-h-[420px] overflow-y-auto rounded-xl border border-[#1F3A2D] bg-[#0B0B0B]">

                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      to={`/product/${product.id}`}
                      onClick={handleSearchClose}
                      className="flex items-center gap-3 p-3 border-b border-[#1F3A2D] last:border-b-0 hover:bg-[#11251B] transition"
                    >

                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg object-cover bg-[#101010] shrink-0"
                      />

                      <div className="min-w-0 flex-1">

                        <p className="text-[10px] uppercase tracking-wider text-gray-500">
                          {product.brand}
                        </p>

                        <h3 className="text-xs sm:text-sm font-semibold text-white truncate">
                          {product.name}
                        </h3>

                        {product.price && (
                          <p className="text-xs sm:text-sm font-bold text-[#63D69B] mt-1">
                            ₹
                            {Number(
                              product.price
                            ).toLocaleString("en-IN")}
                          </p>
                        )}

                      </div>

                    </Link>
                  ))
                ) : (
                  <div className="p-6 text-center">

                    <Search
                      size={25}
                      className="mx-auto text-gray-600 mb-2"
                    />

                    <p className="text-sm text-gray-400">
                      No products found
                    </p>

                    <p className="text-xs text-gray-600 mt-1">
                      Try another product name or brand.
                    </p>

                  </div>
                )}

              </div>
            )}

          </div>

        </div>
      )}

      {/* =========================================
          MOBILE / TABLET NAVIGATION
      ========================================== */}

      {open && (
        <nav className="md:hidden bg-[#080808] border-t border-[#1F3A2D] backdrop-blur-xl">

          <div className="container-shell py-3 sm:py-4 flex flex-col gap-2">

            {siteConfig.nav.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    isActive
                      ? "bg-[#1F5D43] text-white"
                      : "text-gray-300 hover:bg-[#13251D] hover:text-[#63D69B]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            {/* MOBILE PROFILE */}

            <Link
              to={isLoggedIn ? "/profile" : "/login"}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-[#13251D] hover:text-[#63D69B] transition"
            >
              <User size={19} />

              {isLoggedIn ? "Profile" : "Login"}
            </Link>

            {isLoggedIn && (
              <Link
                to="/profile/edit"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:bg-[#13251D] hover:text-[#63D69B] transition"
              >
                <Edit3 size={19} />
                Edit Profile
              </Link>
            )}

          </div>

        </nav>
      )}

    </header>
  );
}