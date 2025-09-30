import React from "react";
import '../Mystyles/Login.CSS'
function Login() {
    return (
        <>
            <h1>Welcome Harun</h1>
            <label>UserName:</label>
            <input type="text" id="Username" name="username" />
            <br />
            <label>Password:</label>
            <input type="password" id="Password" name="password" />
            <br />
            <button>Login</button>
            <br />
            <input type="checkbox" id="rememberMe" name="rememberMe" />
            <label htmlFor="rememberMe">Remember Me</label>
        </>
    );
}

export default Login;
