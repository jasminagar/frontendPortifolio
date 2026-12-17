import { useState } from 'react';
import { Link } from 'react-router';
import { register } from '../../services/apiRequests';
import './register.css';
import '../../shared/auth.css';

function Register() {

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

    async function handleRegister(e){
      e.preventDefault();

      const form = e.currentTarget;
      const formdata = new FormData(form);
      const username = formdata.get('username');
      const password  = formdata.get('password');
      const confirmPassword = formdata.get('confirmPassword');

      setError('');
      setMessage('');

      if(password !== confirmPassword){
        setError('Matcher ikke');
        return;
      }

      try{
        setLoading(true);
        await register(username, password)
        setMessage('Bruger registeret');
        form.reset();
      } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
}

  return (
    <div className="register-container">

      <form className="register-form" onSubmit={handleRegister}>

        <h1>MyGarage</h1>
        <h2>Opret bruger</h2>

        <label>Brugernavn</label>
        <input type="text" placeholder='Indtast brugernavn' name="username" required />

        <label>Password</label>
        <input
          type="password"
          placeholder="Indtast password"
          name='password' required
        />

        <label>Bekræft password</label>
        <input
          type="password"
          placeholder="Gentag password"
          name='confirmPassword' required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Opretter bruger...' : 'Opret bruger'}
        </button>

        {message && <p className="success">{message}</p>}

        {error && <p className="error">{error}</p>}

      </form>
      <p>
        Har du allerede en konto? <Link to="/login">Log ind</Link>
      </p>

    </div>
  );
}

export default Register;
