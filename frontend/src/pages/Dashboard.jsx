import { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../context/auth-context';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { user } = useContext(AuthContext);

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      try {
        const searchParam = search ? `&search=${encodeURIComponent(search)}` : '';
        const res = await api.get(`/products?page=${page}&size=10${searchParam}`);
        if (!ignore) {
          setProducts(res.data.content);
          setTotalPages(res.data.totalPages);
          setError('');
        }
      } catch (err) {
        if (!ignore) {
          setError(err.response?.data?.message || 'Failed to fetch products');
        }
      }
    };

    fetchProducts();
    return () => {
      ignore = true;
    };
  }, [page, search]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await api.delete(`/products/${id}`);
        setSuccess('Product deleted successfully');
        setProducts(products.filter(product => product.id !== id));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete product');
      }
    }
  };

  return (
    <div className="card" style={{ marginTop: '2rem' }}>
      <h2>Products</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      
      <div style={{ margin: '1rem 0' }}>
        <input 
          type="text" 
          placeholder="Search products by name..." 
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(0);
          }}
          style={{ padding: '0.5rem', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }}
        />
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price</th>
            <th>Quantity</th>
            {user.role === 'ADMIN' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id}>
              <td>{product.id}</td>
              <td>{product.name}</td>
              <td>${product.price}</td>
              <td>{product.quantity}</td>
              {user.role === 'ADMIN' && (
                <td>
                  <Link to={`/product/edit/${product.id}`} className="btn" style={{ marginRight: '0.5rem', padding: '0.25rem 0.5rem' }}>Edit</Link>
                  <button className="btn btn-danger" style={{ padding: '0.25rem 0.5rem' }} onClick={() => handleDelete(product.id)}>Delete</button>
                </td>
              )}
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan={user.role === 'ADMIN' ? 5 : 4} style={{ textAlign: 'center' }}>No products found</td>
            </tr>
          )}
        </tbody>
      </table>

      <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button 
          className="btn" 
          disabled={page === 0} 
          onClick={() => setPage(p => Math.max(0, p - 1))}
        >
          Previous
        </button>
        <span>Page {page + 1} of {Math.max(1, totalPages)}</span>
        <button 
          className="btn" 
          disabled={page >= totalPages - 1} 
          onClick={() => setPage(p => p + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
