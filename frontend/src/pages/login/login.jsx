
import { useState } from 'react';
import { Link } from 'react-router';
import '../../shared/auth.css';

function Login({ onLogin }) {

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

    async function handleLogin(e){
      e.preventDefault();
      const form = e.currentTarget;
      const formData = new FormData(form);
      const username = formData.get('username');
      const password = formData.get('password');

      setError('');

      try{
        setLoading(true);
        await onLogin(username, password);
        } catch (error) {
      setError('Login mislykkedes. Kontrollér dine oplysninger.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-container">
      <h1>MyGarage</h1>
      <h2>Log ind</h2>

      <form onSubmit={handleLogin}>
      <input
  type="text"
  name="username"
  placeholder="Brugernavn"
  required
/>

<input
  type="password"
  name="password"
  placeholder="Password"
  required
/>

        <button type="submit" disabled={loading}>
          {loading ? 'Logger ind...' : 'Log ind'}
        </button>
        <p>
          Har du ikke en konto? <Link to="/register">Opret bruger</Link>
        </p>
      </form>

      <p>{error}</p>
    </div>
  );
}

export default Login;
