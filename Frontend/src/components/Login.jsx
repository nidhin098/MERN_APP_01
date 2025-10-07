import React, { useState } from 'react'
import TextField from '@mui/material/TextField'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Login = () => {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  function submitValue(e) {
    e.preventDefault();
    axios.post("http://localhost:5000/api/user", form)
      .then((response) => {
        alert("Logged in successfully");
        if (response.data.usertoken) {
          localStorage.setItem("token", response.data.usertoken);
          navigate("/");
        } else {
          console.error("Error: Invalid response from server");
        }
      })
      .catch((error) => {
        console.error(error);
        alert("Something went wrong: Please check your email & password");
      });
  }

  return (
    <div style={{ textAlign: "center", marginTop: "5rem" }}>
      <h2 style={{ color: "black" }}>LOGIN</h2>
      <Box
        component="form"
        onSubmit={submitValue}
        sx={{ '& > :not(style)': { m: 1, width: '35ch' } }}
        noValidate
        autoComplete="off"
      >
        <TextField
          id="email"
          label="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          variant="standard"
          required
        /><br />

        <TextField
          id="password"
          label="Password"
          type="password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          variant="standard"
          required
        /><br />

        <Button
          variant="contained"
          type="submit"
          style={{ backgroundColor: "black", color: "white", marginTop: "10px" }}
        >
          Login
        </Button>
      </Box>
    </div>
  );
};

export default Login;
