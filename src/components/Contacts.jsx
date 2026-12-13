import React, { useState } from "react";
import { Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import contact from "../assets/contact.png";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("idle"); 
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "0582e0c3-4d82-4c81-b0be-1a05b2e2b463",
          subject: `New Portfolio Message from ${formData.name}`,
          ...formData,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 py-20 pb-28 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-6xl relative z-10">
        <div className="text-center mb-8" data-aos="fade-up">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 dark:text-white text-gray-900">
            Get In <span className="text-red-500 dark:text-red-400">Touch</span>
          </h2>
        </div>

        <div className="relative max-w-xl mx-auto">
          <div
            className="relative z-0 flex justify-center pointer-events-none select-none -mb-36 sm:-mb-40"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            <div className="relative w-64 sm:w-72 flex justify-center">
              <div className="absolute top-6 w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-red-400/60 dark:bg-red-500/35 blur-3xl scale-110" />
              <img
                src={contact}
                alt="Contact"
                className="relative z-10 w-full h-auto drop-shadow-[0_14px_28px_rgba(0,0,0,0.3)] mask-[linear-gradient(to_bottom,black_66%,transparent_95%)]"
              />
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            data-aos="fade-up"
            className="relative z-10 flex flex-col gap-5 dark:bg-zinc-900/85 bg-white/85 p-8 sm:p-10 rounded-3xl border dark:border-zinc-800 border-gray-200/80 backdrop-blur-xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.2)] dark:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.75)] w-full"
          >
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Name"
              required
              className="w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400"
            />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              required
              className="w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400"
            />

            <textarea
              name="message"
              rows="5"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              required
              className="w-full px-5 py-4 rounded-xl border outline-hidden text-base transition-all dark:border-zinc-800 border-gray-200 dark:bg-zinc-900/60 bg-white dark:text-white text-gray-800 focus:border-red-500 dark:focus:border-red-400"
            />

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-medium text-base bg-red-600 hover:bg-red-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed transition-all cursor-pointer w-full sm:w-fit"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={18} className="animate-spin" />
                    Sending...
                  </>
                ) : status === "success" ? (
                  <>
                    <CheckCircle size={18} />
                    Sent
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="text-sm text-green-500 font-medium flex items-center gap-1.5">
                  <CheckCircle size={16} /> Message sent to your inbox.
                </p>
              )}

              {status === "error" && (
                <p className="text-sm text-red-500 font-medium flex items-center gap-1.5">
                  <AlertCircle size={16} /> Could not send. Check your key and try again.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contacts;