import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  const [loading, setLoading] = useState(false);

  const signup = async () => {
    if (!form.name || !form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    if (form.password !== form.confirm) {
      alert("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.error);
        setLoading(false);
        return;
      }

      // ✅ SAVE USER
      localStorage.setItem("user", JSON.stringify(data.user));

      alert("✅ Account created successfully!");

      navigate("/login");

    } catch (err) {
      console.log(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-10 py-16 
        bg-gradient-to-br from-black via-[#0f172a] to-purple-900 text-white
        flex flex-col lg:flex-row items-center justify-center min-h-screen relative overflow-hidden text-black dark:text-white">
    
      <img
        src="/gradient.png"
        className="absolute top-0 right-0 opacity-60 -z-10"
      />

      <div className="absolute top-[20%] right-[-5%] w-[40rem] h-0 
      shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg] -z-10" />

      <div className="hidden lg:flex flex-1 items-center justify-center px-6">
        <img src="/Bot-removebg-preview.png" className="w-[400px]" />
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-10">

        <div className="bg-white/10 backdrop-blur-xl p-6 rounded-xl w-[90%] max-w-md">

          <h2 className="text-3xl mb-5">Sign Up</h2>

          <input
            placeholder="Name"
            className="w-full p-3 mb-2 text-black rounded"
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
          />

          <input
            placeholder="Email"
            className="w-full p-3 mb-2 text-black rounded"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 mb-2 text-black rounded"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Confirm Password"
            className="w-full p-3 mb-3 text-black rounded"
            onChange={(e) =>
              setForm({ ...form, confirm: e.target.value })
            }
          />

          <button
            onClick={signup}
            className="w-full bg-purple-500 py-2 rounded"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </div>
      </div>
    </div>
  );
}