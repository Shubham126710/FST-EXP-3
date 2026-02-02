import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Dashboard() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2>Dashboard</h2>
				<p className="text-muted">Overview and metrics go here.</p>
			</div>
		</div>
	);
}

function Profile() {
	return (
		<div className="container mt-5">
			<div className="card p-4 shadow-sm">
				<h2>Profile</h2>
				<p className="text-muted">User profile information.</p>
			</div>
		</div>
	);
}

function App() {
	return (
		<BrowserRouter>
			<nav className="navbar navbar-expand bg-light">
				<div className="container">
					<Link className="navbar-brand" to="/dashboard">Experiment 3</Link>
					<div>
						<Link className="nav-link d-inline-block" to="/dashboard">Dashboard</Link>
						<Link className="nav-link d-inline-block" to="/profile">Profile</Link>
					</div>
				</div>
			</nav>

			<Routes>
				<Route path="/dashboard" element={<Dashboard />} />
				<Route path="/profile" element={<Profile />} />
			</Routes>
		</BrowserRouter>
	);
}

export default App;
