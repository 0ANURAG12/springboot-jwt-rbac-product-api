import { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AuthContext } from './context/auth-context';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ProductForm from './pages/ProductForm';

const PrivateRoute = ({ children, roles }) => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
};

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  
  if (!user) return null;

  return (
    <nav className="navbar">
      <h2>Secure PMS</h2>
      <div className="nav-links">
        <Link to="/">Dashboard</Link>
        {user.role === 'ADMIN' && <Link to="/product/new">Add Product</Link>}
        <span>({user.sub})</span>
        <button className="btn btn-danger" onClick={logout}>Logout</button>
      </div>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <div className="container">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route 
              path="/" 
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/product/new" 
              element={
                <PrivateRoute roles={['ADMIN']}>
                  <ProductForm />
                </PrivateRoute>
              } 
            />
            <Route 
              path="/product/edit/:id" 
              element={
                <PrivateRoute roles={['ADMIN']}>
                  <ProductForm />
                </PrivateRoute>
              } 
            />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
