import { useState } from "react";

function FormValidation() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("All fields are required");
      return;
    }

    if (!email.includes("@")) {
      setMessage("Invalid Email");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be 6+ characters");
      return;
    }

    setMessage("Form Submitted Successfully ✅");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-[350px] space-y-5"
      >
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Login Form
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
          Submit
        </button>

        <p className="text-center text-sm text-red-500">{message}</p>
      </form>
    </div>
  );
}

export default FormValidation;