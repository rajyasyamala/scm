import './Signup.css';
import {useState} from 'react';
import { useNavigate } from "react-router-dom";
import axios from 'axios';

function Singup({setUser}) {

    const [formData, setFormData] = useState({
        username: "",
        password: "",
        confirmPassword: ""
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
        if(formData.password === formData.confirmPassword && formData.password.length >= 5){
            axios.post('http://localhost:5000/signup', {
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
                    alert("User creation failed");
                }
              })
              .catch(function (error) {
                console.log(error);
              });
        }else{
            alert("Passwords do not match or too short");
        }
    };

  return (
   
    <div className='signup'>
        <div className="signup-container">
        <h2>Signup</h2>
        <form id="signup-form">
            <div className="input-box">
                <label htmlFor="username">Username</label>
                <input type="text" id="username" onChange={handleChange} name="username" required/>
            </div>

            <div className="input-box">
                <label htmlFor="password">Password</label>
                <input type="password" id="password" onChange={handleChange} name="password" required/>
            </div>

            <div className="input-box">
                <label htmlFor="confirm-password">Confirm Password</label>
                <input type="password" id="confirm-password" onChange={handleChange} name="confirmPassword" required/>
            </div>

            <p id="error-message" className="error-message"></p>

            <button type="button" onClick={handleSubmit}>Create Account</button>
            <button type="reset">Reset</button>
        </form>
    </div>
    </div>
    
  );
}

export default Singup;
