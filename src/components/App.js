import logo from "../assets/red30-tech-logo.png";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./Home"
import Categories from "./Categories";
import Category from "./Category";
import Header from "./Header";
import Session from "./Session";


function App() {
  return (
    <div className="app">
      <header className="container">
        <img
          className="logo"
          src={logo}
          alt="Red30 Tech logo"
          title="Red30 Tech | Home"
        />

        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/categories">Categories</Link>
        </nav>

      </header>

      <Routes>
        <Route path="/" element={<Home title="Welcome to Red30 Tech" />} />
        <Route path="categories" element={<Categories/>}>
          <Route path=":catId" element={<Category/>}>
             <Route path=":sessionId" element={<Session/>} />
          </Route>
        </Route>
        <Route
          path="*"
          element={<h1 className="not-found">Page Not Found</h1>}
        />
      </Routes>

      <footer className="container">
        &copy;2022 | <a href="https://red30tech.com/">Red30 Tech</a>
      </footer>
    </div>
  );
}

export default App;
