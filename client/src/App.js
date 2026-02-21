import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Library from "./pages/Library";
import CreateCoffee from "./pages/CreateCoffee";

function App() {
  return (
    <Router>
      <nav className="navbar">
        <h1>Coffee Library ☕</h1>
        <div>
          <Link to="/">Library</Link>
          <Link to="/create">Add Coffee</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Library />} />
        <Route path="/create" element={<CreateCoffee />} />
      </Routes>
    </Router>
  );
}

export default App;