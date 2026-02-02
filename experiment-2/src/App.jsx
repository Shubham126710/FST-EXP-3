import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2>Home Page</h2>
				<p className="text-muted">Simple navigation demo for Experiment 2.</p>
			</div>
		</div>
	);
}

function Contact() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2>Contact Page</h2>
				<p className="text-muted">Contact details or a contact form would go here.</p>
			</div>
		</div>
	);
}

function App() {
	return (
		<BrowserRouter>
			<header className="bg-light py-2">
				<div className="container">
					<Link className="navbar-brand" to="/">Experiment 2</Link>
					<nav className="d-inline-block ms-3">
						<Link className="nav-link d-inline-block" to="/">Home</Link>
						<Link className="nav-link d-inline-block" to="/contact">Contact</Link>
					</nav>
				</div>
			</header>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/contact" element={<Contact />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
