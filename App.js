import logo from './logo.svg';
import './App.css';
import React from "react";

function App() {
  return (
    <div className="App">
      <div className="logo-box">

        <img src="/icon.jpg" alt="logo" className="main-logo" />
        <h2>Sign in</h2>

        <button className="social-btn">
          <img src="/logo192.png" alt="google" />
          Sign in with Google
        </button>

        <button className="social-btn">
          <img src="/icon.jpg" alt="facebook" />
          Sign in with Facebook
        </button>

        <hr />
        <span className="or-text">Or</span>

        <form>
          <input type="email" placeholder="Enter the mail id" />
          <button className="next-btn" type="submit">Next</button>
        </form>

        <button className="link-btn">Forgot password</button>

        <p>
          Don't have an account? <a href="/signup">Sign up</a>
        </p>

      </div>
    </div>
  );
}
export default App;

