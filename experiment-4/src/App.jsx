import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Home() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2>Home</h2>
				<p className="text-muted">Welcome to Experiment 4.</p>
			</div>
		</div>
	);
}

function NotFound() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2>Page Not Found</h2>
				<p className="text-muted">The page you are looking for does not exist.</p>
			</div>
		</div>
	);
}

function App() {
	return (
		<BrowserRouter>
			<header className="bg-light py-2">
				<div className="container">
					<Link className="navbar-brand" to="/">Experiment 4</Link>
				</div>
			</header>

			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="*" element={<NotFound />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
