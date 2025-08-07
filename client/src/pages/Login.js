// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { useAuth } from '../context/AuthContext'; // Make sure this path is correct

// function Login() {
//   const navigate = useNavigate();
//   const { login } = useAuth(); // Pull login function from context

//   const [formData, setFormData] = useState({
//     username: '',
//     password: ''
//   });

//   const handleChange = (e) =>
//     setFormData({ ...formData, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       // Step 1: Login
//       await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, formData, {
//         withCredentials: true
//       });

//       // Step 2: Fetch session immediately after login
//       const sessionRes = await axios.get(`${process.env.REACT_APP_API_URL}/api/auth/session`, {
//         withCredentials: true
//       });

//       const { role, username } = sessionRes.data;

//       // Step 3: Set global auth state
//       login(role, username);

//       // Step 4: Navigate based on role
//       if (role === 'admin') {
//         navigate('/admin-dashboard');
//       } else if (role === 'student') {
//         navigate('/student-dashboard');
//       } else {
//         alert('Unknown role!');
//       }
//     } catch (err) {
//       alert(err.response?.data?.message || 'Login failed');
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <h2>Login</h2>
//       <input
//         name="username"
//         placeholder="Username"
//         onChange={handleChange}
//         required
//       /><br />
//       <input
//         name="password"
//         type="password"
//         placeholder="Password"
//         onChange={handleChange}
//         required
//       /><br />
//       <button type="submit">Login</button>
//     </form>
//   );
// }

// export default Login;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext'; // Ensure path is correct

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth(); // Global login setter

  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Step 1: Login
      await axios.post(`${process.env.REACT_APP_API_URL}/api/auth/login`, formData, {
        withCredentials: true
      });

      // Step 2: Get session
      const sessionRes = await axios.get(`${process.env.REACT_APP_API_URL}/api/auth/session`, {
        withCredentials: true
      });

      const { role, username } = sessionRes.data;

      // Step 3: Set auth state
      login(role, username);

      // Step 4: Navigate based on role
      if (role === 'admin') {
        navigate('/admin-dashboard');
      } else if (role === 'student') {
        navigate('/student-dashboard');
      } else {
        alert('Unknown role!');
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <h2 style={styles.heading}>Login</h2>

        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          required
          style={styles.input}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
          style={styles.input}
        />

        <button type="submit" style={styles.button}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f7f9fc',
    fontFamily: "'Poppins', sans-serif",
  },
  form: {
    backgroundColor: '#ffffff',
    padding: '40px',
    borderRadius: '12px',
    boxShadow: '0 0 15px rgba(0,0,0,0.1)',
    width: '100%',
    maxWidth: '400px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  heading: {
    textAlign: 'center',
    fontSize: '24px',
    color: '#1e293b',
    marginBottom: '10px',
  },
  input: {
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    width: '100%',
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    backgroundColor: '#2563eb',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    transition: 'background 0.3s',
  },
};

export default Login;
