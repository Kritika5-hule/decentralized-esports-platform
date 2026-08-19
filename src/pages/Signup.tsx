import { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { isLoggedIn } from "@/lib/storage";
import API_BASE from "@/lib/api";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (isLoggedIn()) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();
  setError("");
  setLoading(true);

  try {
    const res = await fetch(`${API_BASE}/auth/signup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const text = await res.text();
    let data;

    try {
      data = JSON.parse(text);
    } catch {
      throw new Error(`Server returned non-JSON response: ${text.slice(0, 100)}`);
    }

    if (!res.ok) {
      throw new Error(data.message || "Signup failed");
    }

    alert("Signup successful");
    navigate("/login", { replace: true });
  } catch (error: any) {
    setError(error.message || "Signup failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute w-[400px] h-[400px] bg-purple-500/20 blur-3xl rounded-full top-10 right-10" />
      <div className="absolute w-[400px] h-[400px] bg-cyan-500/20 blur-3xl rounded-full bottom-10 left-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 40 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative glass-card w-full max-w-md p-8 rounded-2xl border border-cyan-500/20 shadow-2xl"
      >
        <h1 className="text-3xl font-bold text-center text-cyan-400 mb-2">
          Join NexArena
        </h1>

        <p className="text-center text-zinc-400 mb-6">
          Create your gaming identity
        </p>

        <form onSubmit={handleSignup} className="space-y-5">
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-black border border-zinc-700 text-white outline-none focus:border-cyan-400"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-black border border-zinc-700 text-white outline-none focus:border-cyan-400"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-black border border-zinc-700 text-white outline-none focus:border-cyan-400"
            required
          />

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}

          <motion.button
            whileTap={{ scale: 0.97 }}
            whileHover={{ scale: 1.02 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-cyan-400 text-black font-semibold rounded-lg shadow-lg disabled:opacity-70"
          >
            {loading ? "Signing Up..." : "Sign Up"}
          </motion.button>
        </form>

        <p className="text-sm text-zinc-400 text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-400 hover:underline">
            Login
          </Link>
        </p>

        <Link
          to="/"
          className="block text-center text-sm text-zinc-500 hover:text-cyan-400 mt-4"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default Signup;