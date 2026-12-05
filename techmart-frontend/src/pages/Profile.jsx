import { useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Camera,
  Edit3,
  LogOut,
  Heart,
  Package,
  Trash2,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

export default function Profile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const {
    user,
    logout,
    updateProfileImage,
  } = useAuth();

  const { count: wishlistCount } = useWishlist();

  if (!user) {
    return (
      <div className="container-shell py-24 text-center">

        <div className="w-20 h-20 mx-auto rounded-2xl bg-surface-light border border-border flex items-center justify-center shadow-card">
          <User
            size={34}
            className="text-accent"
          />
        </div>

        <h1 className="mt-6 font-display text-3xl font-bold text-ink">
          Login Required
        </h1>

        <p className="mt-3 text-ink-muted">
          Please login to view your profile.
        </p>

        <Link
          to="/login"
          className="btn-primary inline-flex mt-7"
        >
          Login
        </Link>

      </div>
    );
  }

  // --------------------------------
  // CHANGE PROFILE IMAGE
  // --------------------------------

  function handleImageChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Profile image must be less than 2MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      updateProfileImage(reader.result);
    };

    reader.readAsDataURL(file);

    // Allows selecting the same image again
    e.target.value = "";
  }

  // --------------------------------
  // REMOVE PROFILE IMAGE
  // --------------------------------

  function handleRemoveImage() {
    if (!user.profileImage) return;

    updateProfileImage(null);
  }

  // --------------------------------
  // LOGOUT
  // --------------------------------

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div className="container-shell py-12 md:py-16">

      {/* Header */}

      <div className="mb-10">

        <p className="text-accent uppercase tracking-[4px] text-sm font-semibold">
          My Account
        </p>

        <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold text-ink">
          Profile
        </h1>

        <p className="mt-3 text-ink-muted">
          Manage your account and personal information.
        </p>

      </div>

      {/* Profile Card */}

      <div className="max-w-4xl">

        <div className="relative overflow-hidden rounded-3xl bg-surface border border-border shadow-card">

          {/* Powder blue glow */}

          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-accent-dim blur-[120px] opacity-35" />

          <div className="relative p-6 md:p-10">

            {/* Profile top */}

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">

              <div className="flex items-center gap-6">

                {/* Profile Image */}

                <div className="relative shrink-0">

                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden bg-surface-light border-2 border-border shadow-sm">

                    {user.profileImage ? (
                      <img
                        src={user.profileImage}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <User
                          size={52}
                          className="text-accent"
                        />
                      </div>
                    )}

                  </div>

                  {/* Image buttons */}

                  <div className="absolute -bottom-2 right-0 flex items-center gap-2">

                    {/* Camera / Upload */}

                    <button
                      type="button"
                      onClick={() =>
                        fileInputRef.current?.click()
                      }
                      className="w-10 h-10 rounded-full bg-accent border-2 border-surface text-white flex items-center justify-center hover:bg-accent-cyan transition-all shadow-lg"
                      aria-label="Change profile photo"
                    >
                      <Camera size={18} />
                    </button>

                    {/* Remove */}

                    {user.profileImage && (
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="w-10 h-10 rounded-full bg-surface-light border-2 border-surface text-red-500 flex items-center justify-center hover:bg-red-500 hover:text-white transition-all shadow-lg"
                        aria-label="Remove profile photo"
                      >
                        <Trash2 size={17} />
                      </button>
                    )}

                  </div>

                  {/* Hidden File Input */}

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="hidden"
                  />

                </div>

                {/* User info */}

                <div>

                  <h2 className="font-display text-2xl md:text-3xl font-bold text-ink">
                    {user.name}
                  </h2>

                  <p className="mt-2 text-ink-muted">
                    {user.email}
                  </p>

                  <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-surface-light border border-border px-3 py-1.5">

                    <span className="w-2 h-2 rounded-full bg-accent-cyan" />

                    <span className="text-xs text-ink font-medium">
                      Active Account
                    </span>

                  </div>

                </div>

              </div>

              {/* Buttons */}

              <div className="flex flex-col sm:flex-row gap-3">

                <Link
                  to="/profile/edit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-button border border-gold/45 hover:brightness-110 text-white px-5 py-3 font-semibold transition-all shadow-sm"
                >
                  <Edit3 size={18} />
                  Edit Profile
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/40 bg-red-500/5 text-red-500 hover:bg-red-500 hover:text-white px-5 py-3 font-semibold transition-all"
                >
                  <LogOut size={18} />
                  Logout
                </button>

              </div>

            </div>

            {/* Divider */}

            <div className="my-8 border-t border-border" />

            {/* Account stats */}

            <div className="grid sm:grid-cols-2 gap-4">

              {/* Wishlist */}

              <Link
                to="/wishlist"
                className="group rounded-2xl bg-surface-light border border-border p-5 hover:border-accent hover:bg-surface-hover transition-all"
              >

                <div className="flex items-center justify-between">

                  <div className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center">

                    <Heart
                      size={21}
                      className="text-accent"
                    />

                  </div>

                  <span className="text-2xl font-bold text-ink">
                    {wishlistCount}
                  </span>

                </div>

                <h3 className="mt-4 font-semibold text-ink">
                  Wishlist
                </h3>

                <p className="mt-1 text-sm text-ink-muted">
                  Your saved products
                </p>

              </Link>

              {/* Orders */}

              <Link
                to="/orders"
                className="group rounded-2xl bg-surface-light border border-border p-5 hover:border-accent hover:bg-surface-hover transition-all"
              >

                <div className="flex items-center justify-between">

                  <div className="w-11 h-11 rounded-xl bg-surface border border-border flex items-center justify-center">

                    <Package
                      size={21}
                      className="text-accent"
                    />

                  </div>

                  <span className="text-accent text-sm font-semibold">
                    View
                  </span>

                </div>

                <h3 className="mt-4 font-semibold text-ink">
                  Order History
                </h3>

                <p className="mt-1 text-sm text-ink-muted">
                  View your previous orders
                </p>

              </Link>

            </div>

            {/* Change photo hint */}

            <p className="mt-6 text-xs text-ink-faint">
              Profile photo: JPG, PNG or WEBP · Maximum 2MB
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}