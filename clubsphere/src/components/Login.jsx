// File: src/components/Login.jsx
import { useState } from "react";


export default function Login({ switchMode }) {
const [form, setForm] = useState({ email: "", password: "" });
const [error, setError] = useState(null);


const handleSubmit = (e) => {
e.preventDefault();


if (!form.email || !form.password) {
setError("All fields are required");
return;
}


setError(null);
console.log("LOGIN DATA:", form);
};


return (
<div className="animate-fadeIn space-y-6 flex flex-col items-center justify-center h-dvh">
<h2 className="text-3xl font-semibold text-center text-gray-800 ">Welcome Back</h2>


<form className="space-y-5 w-3xl flex flex-col items-center justify-center " onSubmit={handleSubmit}>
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


{error && <p className="text-red-500 text-sm text-center">{error}</p>}


<button
type="submit"
className="w-2xs bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition"
>
Login
</button>
</form>


<p className="text-center text-gray-600">
Don't have an account?
<button
className="text-indigo-600 font-medium ml-1 hover:underline"
onClick={switchMode}
>
Sign Up
</button>
</p>
</div>
);
}