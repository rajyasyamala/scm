import './Welcome.css';

function Welcome() {

  return (
    <div className="welcome">
    <header>
        <nav>
            <ul>
                {/* <li><a href="#">Home</a></li> */}
                <li><a href="/login">Login</a></li>
                <li><a href="/signup">Signup</a></li>
                {/* <li><a href="/aboutus">About Us</a></li> */}
            </ul>
        </nav>
    </header>

    <main>
        <div className="overlay">
            <h1 className="welcome-text">Welcome To <br/> Smart Contacts Manager</h1>
        </div>
    </main>
    </div>
  );
}

export default Welcome;
