
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { useState } from 'react';


function AuthForm({ isLogin, onClose }) {
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!isLogin && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin
        ? { email: formData.email, password: formData.password }
        : formData;

      const { data } = await axios.post(endpoint, payload);
      localStorage.setItem("token", data.token);
      navigate('/');
      onClose();
    } catch (error) {
      setError(error.response?.data?.message || 'An error occurred');
    }
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50 ">
      <div   
           className="rounded-lg shadow-xl p-2  max-w-md relative bg-cover bg-center bg-gray-50 w-full ">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-2xl text-black-500 hover:text-gray-600 rounded-full"
          aria-label="Close"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-4 mt-4 text-center">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {error && (
          <div className="border border-red-500 text-red-700 p-2 mb-4 rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-2">
          {!isLogin && (
            <div>
              <label htmlFor="name">Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border p-1 rounded"
              />
            </div>
          )}

          <div>
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border p-1 rounded"
            />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border p-1 rounded"
            />
          </div>

          {!isLogin && (
            <div>
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                className="w-full border p-1 rounded"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#1b1819] text-white py-2 rounded hover:bg-[#2f2d2d]"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="mt-3 text-center">
          <p className="text-gray-500 mt-8 ">
            {isLogin ? (
              <>
                Don't have an account?{" "}
                <a
                  href="/signup"
                  className="text-[#333] hover:text-indigo-800 font-medium ml-2"
                >
                  Sign up
                </a>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <a
                  href="/login"
                  className="text-[#333] hover:text-indigo-800 font-medium"
                >
                  Login
                </a>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default AuthForm;
