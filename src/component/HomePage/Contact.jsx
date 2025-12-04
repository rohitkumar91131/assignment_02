import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    query: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <section className="w-full py-12 px-6 bg-gray-50">
      <div className="max-w-xl mx-auto bg-white shadow-md p-8 rounded-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Contact Us</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Name</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="border px-3 py-2 rounded-md focus:outline-none focus:ring"
              placeholder="Enter your name"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="border px-3 py-2 rounded-md focus:outline-none focus:ring"
              placeholder="Enter your email"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-sm font-semibold">Query</label>
            <textarea
              name="query"
              required
              value={form.query}
              onChange={handleChange}
              className="border px-3 py-2 rounded-md h-24 resize-none focus:outline-none focus:ring"
              placeholder="Write your message"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>

        </form>
      </div>
    </section>
  );
}
