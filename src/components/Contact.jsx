import { useState } from "react";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://cycle-store-q95c.vercel.app/send-sms";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    phone: "",
    price: "",
  });

  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const payload = {
      name: formData.name.trim(),
      brand: formData.brand.trim() || "Any",
      phone: formData.phone.trim(),
      price: formData.price.trim(),
    };

    if (!payload.name || !payload.phone || !payload.price) {
      setStatus("❌ Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    setStatus("⏳ Sending...");

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok && data.success) {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", brand: "", phone: "", price: "" });
      } else {
        setStatus(
          "❌ Failed to send message: " +
            (data.error || `Server error (${response.status})`)
        );
      }
    } catch {
      setStatus("❌ Error connecting to server");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#1A251D] flex items-center justify-center px-4 border-t border-black">
      <section className="w-full">
        <h2
          className="text-3xl md:text-4xl font-extrabold text-center mb-8 mt-0 
     bg-gradient-to-r from-emerald-400 via-yellow-300 to-emerald-500 
     bg-clip-text text-transparent 
     drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)] tracking-wide"
        >
          ✨ Get in Touch ✨
        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 max-w-lg mx-auto bg-black/40 backdrop-blur-md p-8 rounded-2xl shadow-lg"
        >
          <div className="grid grid-cols-1 gap-4">
            <label htmlFor="name" className="block border-b border-gray-400">
              <input
                type="text"
                name="name"
                id="name"
                required
                maxLength={100}
                placeholder="Your Name*"
                value={formData.name}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <label htmlFor="brand" className="block border-b border-gray-400">
              <input
                type="text"
                name="brand"
                id="brand"
                maxLength={100}
                placeholder="Cycle Brand (optional)"
                value={formData.brand}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <label htmlFor="phone" className="block border-b border-gray-400">
              <input
                type="tel"
                name="phone"
                id="phone"
                required
                maxLength={20}
                pattern="\+?[0-9\s\-\(\)]{7,20}"
                placeholder="Your Phone Number*"
                value={formData.phone}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <label htmlFor="price" className="block border-b border-gray-400">
              <input
                type="text"
                name="price"
                id="price"
                required
                maxLength={60}
                placeholder="Price Range (e.g. 4000 - 15000)*"
                value={formData.price}
                onChange={handleChange}
                className="appearance-none bg-transparent border-none w-full py-2 px-3 text-lg font-medium text-white focus:outline-none"
              />
            </label>

            <div className="text-center mt-20">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#FFC107] text-black font-semibold py-2 px-4 rounded-lg hover:bg-[#e0a800] disabled:opacity-60 disabled:cursor-not-allowed transition"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </div>
          </div>
        </form>

        {status && (
          <p className="text-center mt-4 text-lg text-white">{status}</p>
        )}
      </section>
    </div>
  );
}
