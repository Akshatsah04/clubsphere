// File: src/components/Signup.jsx
import { useState } from "react";

export default function Signup({ switchMode }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password || !form.confirmPassword) {
      setError("All fields are required");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setError(null);
    console.log("SIGNUP DATA:", form);
  };

  return (
    <div className="animate-fadeIn space-y-6 flex flex-col items-center justify-center h-dvh">
      <h2 className="text-3xl font-semibold text-center text-gray-800">Create Account</h2>

      <form className="space-y-5 w-3xl flex flex-col items-center justify-center" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="email"
          placeholder="Outlook Mail"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          type="submit"
          className="w-2xs bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition"
        >
          Sign Up
        </button>
      </form>

      <p className="text-center text-gray-600">
        Already have an account?
        <button
          className="text-indigo-600 font-medium ml-1 hover:underline"
          onClick={switchMode}
        >
          Login
        </button>
      </p>
    </div>
  );
}