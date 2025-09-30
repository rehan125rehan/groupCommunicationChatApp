


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     setError("");

//     // get saved users from localStorage
//     const users = JSON.parse(localStorage.getItem("users")) || [];

//     // check if user exists
//     const user = users.find(
//       (u) => u.username === username && u.password === password
//     );

//     if (user) {
//       localStorage.setItem("currentUser", JSON.stringify(user));
//       navigate("/chat"); // redirect to chat app
//     } else {
//       setError("Invalid username or password");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h2>Login</h2>
//       <form onSubmit={handleLogin} style={styles.form}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           style={styles.input}
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           style={styles.input}
//         />
//         {error && <p style={styles.error}>{error}</p>}
//         <button type="submit" style={styles.button}>
//           Login
//         </button>
//       </form>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     width: "300px",
//     margin: "100px auto",
//     padding: "20px",
//     border: "1px solid #ccc",
//     borderRadius: "8px",
//     textAlign: "center",
//     boxShadow: "0 0 10px rgba(0,0,0,0.1)",
//   },
//   form: {
//     display: "flex",
//     flexDirection: "column",
//   },
//   input: {
//     padding: "8px",
//     margin: "5px 0",
//     borderRadius: "4px",
//     border: "1px solid #ccc",
//   },
//   button: {
//     padding: "10px",
//     marginTop: "10px",
//     borderRadius: "4px",
//     border: "none",
//     backgroundColor: "#007bff",
//     color: "#fff",
//     cursor: "pointer",
//   },
//   error: {
//     color: "red",
//     margin: "5px 0",
//   },
// };

// export default Login;


import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";


const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    let users = JSON.parse(localStorage.getItem("users"));
    if (!users) {
      users = [
        { id: 1, username: "Rehan" },
        { id: 2, username: "Sahil" },
        { id: 3, username: "Soual" },
        { id: 4, username: "Aman" },
        { id: 5, username: "Nisha" },
        { id: 6, username: "Riya" },
      ];
      localStorage.setItem("users", JSON.stringify(users));
    }

    const user = users.find((u) => u.username === username && password === "1234");

    if (user) {
      localStorage.setItem("currentUser", JSON.stringify(user));
      navigate("/chat"); // navigate to your ChatApp component
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2>Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password (1234)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error">{error}</p>}
        <button type="submit">Login</button>
        <p className="info">Password for all users is "1234"</p>
      </form>
    </div>
  );
};

export default Login;
