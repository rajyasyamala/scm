import './App.css';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

import Home from './Home/Home';
import Login from './Login/Login';
import Signup from './Signup/Signup';
import Contacts from './Contacts/Contacts';
import Profile from './Profile/Profile';
import Welcome from './Welcome/Welcome';

function App() {
  const [user, setUser] = useState(null);

  // Check localStorage on initial load
  useEffect(() => {
    console.log("JJJ");
    
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));  // Parse and set user state
    }
  }, []);

  return (
    <Router>
      <Routes>
        {/* Redirect to Home if user is logged in */}
        <Route
          index
          element={user ? <Navigate to="/home" /> : <Welcome />}
        />

        {/* Protect Login and Signup routes, redirect if user is logged in */}
        <Route 
          path="login" 
          element={user ? <Navigate to="/home" /> : <Login setUser={setUser} />} 
        />
        <Route 
          path="signup" 
          element={user ? <Navigate to="/home" /> : <Signup setUser={setUser} />} 
        />

        {/* Home route */}
        <Route 
          path="home" 
          element={user ? <Home setUser={setUser}/> : <Navigate to="/" />} 
        />

        {/* Other Routes */}
        <Route path="contacts" element={<Contacts />} />
        <Route path="profile" element={<Profile />} />

        {/* If no route matches, redirect */}
        <Route path="*" element={<Navigate to={user ? "/home" : "/"} />} />
      </Routes>
    </Router>
  );
}

export default App;
