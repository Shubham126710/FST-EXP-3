import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2 className="mb-2">Home Page</h2>
				<p className="text-muted">Welcome to Experiment 1 — a minimal router demo.</p>
			</div>
		</div>
	);
}

function About() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2 className="mb-2">About Page</h2>
				<p className="text-muted">This page shows a simple route.</p>
			</div>
		</div>
	);
}

function App() {
	return (
		<BrowserRouter>
			<nav className="navbar navbar-expand-lg navbar-light bg-light">
				<div className="container">
					<Link className="navbar-brand" to="/">Experiment 1</Link>
					<div>
						<Link className="nav-link d-inline-block" to="/">Home</Link>
						<Link className="nav-link d-inline-block" to="/about">About</Link>
					</div>
				</div>
			</nav>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/about" element={<About />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
