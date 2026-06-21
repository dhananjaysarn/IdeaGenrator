import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Assessment() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    age: "",
    skill: "",
    budget: "",
    interest: "",
  });

  const handleSubmit = () => {
    localStorage.setItem(
      "founderData",
      JSON.stringify(form)
    );

    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center px-6">

      <div className="glass-card p-8 w-full max-w-xl">

        <h1 className="text-4xl font-bold mb-6">
          Founder DNA Assessment
        </h1>

        <div className="space-y-4">

          <input
            placeholder="Age"
            className="w-full p-3 rounded bg-slate-900"
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />

          <input
            placeholder="Skills"
            className="w-full p-3 rounded bg-slate-900"
            onChange={(e) =>
              setForm({ ...form, skill: e.target.value })
            }
          />

          <input
            placeholder="Budget"
            className="w-full p-3 rounded bg-slate-900"
            onChange={(e) =>
              setForm({ ...form, budget: e.target.value })
            }
          />

          <input
            placeholder="Interest"
            className="w-full p-3 rounded bg-slate-900"
            onChange={(e) =>
              setForm({ ...form, interest: e.target.value })
            }
          />

          <button
            onClick={handleSubmit}
            className="w-full p-4 bg-purple-600 rounded"
          >
            Analyze Founder DNA
          </button>

        </div>
      </div>

    </div>
  );
}