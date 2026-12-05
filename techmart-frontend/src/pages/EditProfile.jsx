import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Camera,
  Trash2,
  Save,
  ArrowLeft,
  Mail,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

export default function EditProfile() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const {
    user,
    updateProfile,
    updateProfileImage,
  } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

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
          Please login to edit your profile.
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

  function handleImageChange(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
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
  }

  function removeProfileImage() {
    updateProfileImage(null);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!name.trim()) {
      return;
    }

    if (!email.trim()) {
      return;
    }

    updateProfile({
      name: name.trim(),
      email: email.trim(),
    });

    navigate("/profile");
  }

  return (
    <div className="container-shell py-12">

      {/* Header */}

      <div className="mb-10">

        <Link
          to="/profile"
          className="inline-flex items-center gap-2 text-ink-muted hover:text-accent transition mb-6"
        >
          <ArrowLeft size={18} />
          Back to Profile
        </Link>

        <p className="text-accent uppercase tracking-[4px] text-sm font-semibold">
          Account Settings
        </p>

        <h1 className="mt-2 font-display text-4xl md:text-5xl font-bold text-ink">
          Edit Profile
        </h1>

        <p className="mt-3 text-ink-muted">
          Update your personal information and profile photo.
        </p>

      </div>

      {/* Main Card */}

      <div className="max-w-4xl">

        <div className="relative overflow-hidden rounded-3xl bg-surface border border-border shadow-card">

          {/* Glow */}

          <div className="absolute -top-32 -right-32 w-80 h-80 rounded-full bg-accent-dim blur-[120px] opacity-35" />

          <div className="relative p-6 md:p-10">

            {/* Profile Photo */}

            <div className="flex flex-col items-center">

              <div className="relative">

                <div className="w-32 h-32 rounded-full overflow-hidden bg-surface-light border-2 border-border shadow-sm">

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

                {/* Camera */}

                <button
                  type="button"
                  onClick={() =>
                    fileInputRef.current?.click()
                  }
                  className="absolute bottom-1 right-1 w-10 h-10 rounded-full bg-accent border-2 border-surface text-white flex items-center justify-center hover:bg-accent-cyan transition-all shadow-lg"
                  aria-label="Change profile photo"
                >
                  <Camera size={18} />
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />

              </div>

              <h2 className="mt-5 text-xl font-semibold text-ink">
                {user.name}
              </h2>

              <p className="mt-1 text-sm text-ink-faint">
                JPG, PNG or WEBP · Maximum 2MB
              </p>

              {/* Remove Photo */}

              {user.profileImage && (
                <button
                  type="button"
                  onClick={removeProfileImage}
                  className="mt-4 inline-flex items-center gap-2 text-sm text-red-500 hover:text-red-600 transition"
                >
                  <Trash2 size={16} />
                  Remove Profile Photo
                </button>
              )}

            </div>

            {/* Divider */}

            <div className="my-10 border-t border-border" />

            {/* Form */}

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Name */}

              <div>

                <label className="block text-sm font-medium text-ink mb-2">
                  Full Name
                </label>

                <div className="relative">

                  <User
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-accent"
                  />

                  <input
                    type="text"
                    value={name}
                    onChange={(e) =>
                      setName(e.target.value)
                    }
                    placeholder="Enter your name"
                    className="w-full rounded-xl bg-surface-light border border-border text-ink placeholder-ink-faint pl-12 pr-4 py-3.5 outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
                  />

                </div>

              </div>

              {/* Email */}

              <div>

                <label className="block text-sm font-medium text-ink mb-2">
                  Email Address
                </label>

                <div className="relative">

                  <Mail
                    size={19}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-accent"
                  />

                  <input
                    type="email"
                    value={email}
                    onChange={(e) =>
                      setEmail(e.target.value)
                    }
                    placeholder="Enter your email"
                    className="w-full rounded-xl bg-surface-light border border-border text-ink placeholder-ink-faint pl-12 pr-4 py-3.5 outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition"
                  />

                </div>

              </div>

              {/* Password Note */}

              <div className="rounded-2xl bg-surface-light border border-border p-5">

                <p className="text-sm font-semibold text-ink">
                  Password
                </p>

                <p className="mt-2 text-sm text-ink-muted">
                  Your current password is kept unchanged.
                  Password management can be added separately.
                </p>

              </div>

              {/* Buttons */}

              <div className="flex flex-col sm:flex-row gap-3 pt-4">

                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-button border border-gold/45 hover:brightness-110 text-white px-6 py-3.5 font-semibold transition-all shadow-sm"
                >
                  <Save size={18} />
                  Save Changes
                </button>

                <Link
                  to="/profile"
                  className="sm:w-40 inline-flex items-center justify-center rounded-xl border border-border bg-surface-light hover:bg-surface-hover text-ink px-6 py-3.5 font-semibold transition"
                >
                  Cancel
                </Link>

              </div>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}