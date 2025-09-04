import { useState } from "react";
import { motion } from "framer-motion";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle, loading, success, error
  const [errorMessage, setErrorMessage] = useState("");

  const validateEmail = (email) => {
    // Basic email regex validation
    return /^\S+@\S+\.\S+$/.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMessage("");

    try {
      // Simulate API request, replace with real API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus("success");
      setEmail("");
    } catch (error) {
      setErrorMessage("Oops! Something went wrong. Please try again.",error);
      setStatus("error");
    }
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="max-w-md mx-auto bg-[#33333;] rounded-3xl shadow-lg p-3 text-center "
    >
      <div className="flex justify-center mb-4">
        <motion.div
          animate={{ 
            rotate: [0, 10, -10, 0],
            y: [0, -5, 0]
          }}
          transition={{ 
            repeat: Infinity, 
            duration: 2,
            ease: "easeInOut"
          }}
          className="text-4xl"
        >
          ✉️
        </motion.div>
      </div>
      
      
      <p className="mb-6 text-[#d0c9e8] font-medium text-xs">
        Get free coloring pages, updates, and special offers!
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <motion.div whileHover={{ scale: 1.02 }}>
          <input
            type="email"
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-1 border-2 border-[#f9d9df] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#9de0d9] text-[#d0c9e8]"
            aria-label="Email address"
            disabled={status === "loading"}
            style={{ boxShadow: "0 4px 0 rgba(0,0,0,0.1)" }}
          />
        </motion.div>

        <motion.button
          type="submit"
          disabled={status === "loading"}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-[#9de0d9] text-[#5a7b8c] px-6 py-1 rounded-xl font-bold flex items-center justify-center gap-2"
          style={{ boxShadow: "0 4px 0 #7bc8c1" }}
          aria-live="polite"
        >
          {status === "loading" ? (
            <>
              <svg
                className="animate-spin h-5 w-5"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8z"
                ></path>
              </svg>
              Sending...
            </>
          ) : (
            <>
              <span>Subscribe</span>
              <span className="text-xl">🎉</span>
            </>
          )}
        </motion.button>
      </form>

      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mt-4 p-3 bg-[#f9d9df] rounded-lg"
        >
          <p className="text-[#5a7b8c] font-medium flex items-center justify-center gap-2">
            <span className="text-xl">🥳</span> Thank you for subscribing!
          </p>
        </motion.div>
      )}
      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-3 bg-[#f9d9df] rounded-lg"
        >
          <p className="text-[#5a7b8c] font-medium flex items-center justify-center gap-2">
            <span className="text-xl">⚠️</span> {errorMessage}
          </p>
        </motion.div>
      )}

      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="mt-4 text-sm text-[#d0c9e8]/80"
      >
        We Will never share your email!
      </motion.p>
    </motion.section>
  );
};

export default NewsletterSignup;