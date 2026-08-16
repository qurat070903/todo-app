"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";

export default function AuthPage() {
  const router = useRouter();

  const [isLogin, setIsLogin] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // ==================================
  // CHECK EXISTING SESSION
  // ==================================

  useEffect(() => {
    async function checkUser() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        router.replace("/");
      }
    }

    checkUser();
  }, [router]);

  // ==================================
  // LOGIN / SIGNUP
  // ==================================

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setMessage("");

    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      setError(
        "Please enter your email and password."
      );
      return;
    }

    setLoading(true);

    try {
      if (isLogin) {
        // ==============================
        // LOGIN
        // ==============================

        const { data, error } =
          await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });

        if (error) {
          setError(error.message);
          return;
        }

        if (data?.user) {
          router.replace("/");
        }

      } else {
        // ==============================
        // SIGN UP
        // ==============================

        const { data, error } =
          await supabase.auth.signUp({
            email: cleanEmail,
            password,
          });

        if (error) {
          setError(error.message);
          return;
        }

        if (data?.session) {
          router.replace("/");
        } else {
          setMessage(
            "Account created successfully. You can now log in."
          );

          setIsLogin(true);
          setPassword("");
        }
      }
    } catch (err) {
      console.error("AUTH ERROR:", err);

      setError(
        err?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">

        {/* ICON */}

        <div className="mb-6 flex justify-center">

          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 text-5xl text-white shadow-lg">
            ✓
          </div>

        </div>

        {/* TITLE */}

        <div className="mb-8 text-center">

          <h1 className="text-4xl font-extrabold text-slate-950">
            {isLogin
              ? "Welcome Back"
              : "Create Account"}
          </h1>

          <p className="mt-2 text-slate-500">
            {isLogin
              ? "Login to manage your tasks"
              : "Create an account to manage your tasks"}
          </p>

        </div>

        {/* FORM */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* EMAIL */}

          <div>

            <label className="mb-2 block font-semibold text-slate-800">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              placeholder="Enter your email"
              autoComplete="email"
              className="w-full rounded-2xl border border-slate-200 bg-blue-50 px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* PASSWORD */}

          <div>

            <label className="mb-2 block font-semibold text-slate-800">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter your password"
              autoComplete={
                isLogin
                  ? "current-password"
                  : "new-password"
              }
              className="w-full rounded-2xl border border-slate-200 bg-blue-50 px-5 py-4 text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
            />

          </div>

          {/* ERROR */}

          {error && (
            <div className="rounded-2xl bg-red-50 p-4 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* MESSAGE */}

          {message && (
            <div className="rounded-2xl bg-green-50 p-4 text-sm font-medium text-green-600">
              {message}
            </div>
          )}

          {/* BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-blue-600 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isLogin
              ? "Login"
              : "Sign Up"}
          </button>

        </form>

        {/* SWITCH */}

        <div className="mt-7 text-center text-slate-500">

          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
              setMessage("");
              setPassword("");
            }}
            className="ml-2 font-bold text-blue-600 hover:text-blue-700"
          >
            {isLogin
              ? "Sign Up"
              : "Login"}
          </button>

        </div>

      </div>

    </main>
  );
}