import { useContext, useState } from "react";
import "./LoginPopup.css";
import { assets } from "../../assets/assets";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { toast, } from "react-toastify";
// import Loader from "../common/Loader/Loader"; ///////////  <-- Add Loader import
import Loader from "../common/Loader";
const LoginPopup = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");
  const [loading, setLoading] = useState(false);   // <-- loader state

  const navigate = useNavigate();
  const { url, setToken, } = useContext(StoreContext);

  const [data, setData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData((d) => ({ ...d, [name]: value }));
  };

  const onLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // show loader
     // Show loader for 2 seconds before sending request
    // await new Promise((res) => setTimeout(res, 2000));
    try {
      const endpoint =
        currState === "Login"
          ? `${url}/api/user/login`
          : `${url}/api/user/register`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(data),
      });

      const res = await response.json();

      if (res.success) {
        toast.success(currState === "Login" ? "Login successful!" : "Account created!");
        setToken(res.token);

        localStorage.setItem("token", res.token);
        localStorage.setItem("name", res.name);

        setShowLogin(false);

        setTimeout(() => navigate("/"), 1000);
      } else {
        toast.error(res.message || "Incorrect details!");
      }
    } catch (err) {
      toast.error("Something went wrong!");
      console.error(err);
    }

    setLoading(false); // hide loader
  };

  return (
    <div className="login-popup">
      <form onSubmit={onLogin} className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <img
            src={assets.cross_icon}
            alt=""
            onClick={() => !loading && setShowLogin(false)}
          />
        </div>

        <div className="login-popup-inputs">
          {currState !== "Login" && (
            <input
              type="text"
              name="name"
              onChange={onChangeHandler}
              value={data.name}
              placeholder="Your name"
              required
            />
          )}

          <input
            name="email"
            onChange={onChangeHandler}
            value={data.email}
            type="email"
            placeholder="Enter your email"
            required
          />

          <input
            name="password"
            onChange={onChangeHandler}
            value={data.password}
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>

        {/* LOADER or BUTTON */}
        {/* BUTTON WITH LOADER */}
        <button disabled={loading} className={loading ? "loading-btn" : ""}>
          {loading ? (
            <>
              {/* <Loader size={2} color="#fff" /> */}
              <span style={{ marginLeft: "8px" }}>
                {currState === "Login" ? "Logging..." : "Creating..."}
              </span>
            </>
          ) : currState === "Sign up" ? (
            "Create Account"
          ) : (
            "Login"
          )}
        </button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>By continuing, you agree to the Terms & Privacy Policy.</p>
        </div>

        {currState === "Login" ? (
          <p>
            Create account?{" "}
            <span onClick={() => setCurrState("Sign up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrState("Login")}>Login</span>
          </p>
        )}
      </form>

      {/* <ToastContainer /> */}
    </div>
  );
};

export default LoginPopup;
