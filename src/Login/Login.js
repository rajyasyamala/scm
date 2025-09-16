import './Login.css';
import {useState} from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function Login({setUser}) {

    const [formData, setFormData] = useState({
      username: "",
      password: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload
    axios.post('http://localhost:5000/login', {
        username:formData.username,
        password:formData.password
      })
      .then(function (response) {
        const data = response['data'];
        
        if(data['state'] === 200) {
            localStorage.setItem("user", JSON.stringify(data['userId']));
            setUser(data['userId']);
            navigate("/home");
        }else{
          alert("User login failed");
      }
      })
      .catch(function (error) {
        console.log(error);
      });
};

  return (
    <div className='login'>
      <div className="login-container">
        <h2>Login</h2>
        <form id="loginForm">
            <div className="input-box">
              <label htmlFor="username">Username:</label>
              <input type="text" id="username" name='username' onChange={handleChange} required/>
            </div>

            <div className="input-box">
              <label htmlFor="password">Password:</label>
              <input type="password" id="password" name='password' onChange={handleChange} required/>
            </div>

            <button type="button" onClick={handleSubmit}>Log In</button>
        </form>
        <p>Don't have an account? <a href="/signup">Signup</a></p>
    </div>
    </div>
  );
}

export default Login;
