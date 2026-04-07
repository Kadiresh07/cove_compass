import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import natureBg from '../assets/nature-bg.jpg';

const AuthPage = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const storedEmail = localStorage.getItem('userEmail');
    const storedPassword = localStorage.getItem('userPassword');

    if (formData.email === storedEmail && formData.password === storedPassword) {
      sessionStorage.setItem('loggedIn', 'true');
      navigate('/');
    } else {
      alert('Invalid email or password');
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    if (!agreeToTerms) {
      alert('Please agree to the terms of service');
      return;
    }

    localStorage.setItem('userEmail', formData.email);
    localStorage.setItem('userPassword', formData.password);
    alert('Signup successful! You can now login.');
    setIsSignup(false);
    setFormData({ email: '', password: '', confirmPassword: '' });
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const switchToSignup = () => {
    setIsSignup(true);
    setFormData({ email: '', password: '', confirmPassword: '' });
  };

  const switchToLogin = () => {
    setIsSignup(false);
    setFormData({ email: '', password: '', confirmPassword: '' });
  };

  return (
    <section 
      className="auth-container"
      style={{
        backgroundImage: `url(${natureBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className={`auth-forms ${isSignup ? 'show-signup' : ''}`}>
        {/* Login Form */}
        <div className="auth-form login">
          <div className="form-content">
            <div className="auth-header">Login</div>
            <form onSubmit={handleLogin}>
              <div className="auth-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="auth-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
                <i 
                  className={`eye-icon ${showPassword ? 'bx-show' : 'bx-hide'}`}
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? '👁️' : '🙈'}
                </i>
              </div>
              <div className="form-link">
                <a href="#" className="forgot-pass">Forgot password?</a>
              </div>
              <div className="auth-field">
                <button type="submit">Login</button>
              </div>
            </form>
          </div>

          <div className="line"></div>

          <div className="social-icons">
            <a href="https://accounts.google.com" target="_blank" rel="noopener noreferrer" className="icon-box">
              G
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="icon-box">
              f
            </a>
            <a href="https://github.com/login" target="_blank" rel="noopener noreferrer" className="icon-box">
              G
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="icon-box">
              in
            </a>
          </div>

          <div className="form-link">
            <span style={{ color: 'white' }}>
              Don't have an account? 
              <a href="#" onClick={switchToSignup} className="link signup-link"> Signup</a>
            </span>
          </div>
        </div>

        {/* Signup Form */}
        <div className="auth-form signup">
          <div className="form-content">
            <div className="auth-header">Signup</div>
            <form onSubmit={handleSignup}>
              <div className="auth-field">
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="auth-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Create password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="auth-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                />
                <i 
                  className={`eye-icon ${showPassword ? 'bx-show' : 'bx-hide'}`}
                  onClick={togglePasswordVisibility}
                >
                  {showPassword ? '👁️' : '🙈'}
                </i>
              </div>
              <div className="terms">
                <label>
                  <input
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                  />
                  I agree to the terms of services
                </label>
              </div>
              <div className="auth-field">
                <button type="submit">Signup</button>
              </div>
            </form>
          </div>

          <div className="line"></div>

          <div className="social-icons">
            <a href="https://accounts.google.com" target="_blank" rel="noopener noreferrer" className="icon-box">
              G
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="icon-box">
              f
            </a>
            <a href="https://github.com/login" target="_blank" rel="noopener noreferrer" className="icon-box">
              G
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="icon-box">
              in
            </a>
          </div>

          <div className="form-link">
            <span>
              Already have an account? 
              <a href="#" onClick={switchToLogin} className="link signup-link"> Login</a>
            </span>
          </div>
        </div>
      </div>

      {/* Back to Home Link */}
      <div className="fixed top-4 left-4">
        <Link 
          to="/" 
          className="bg-white bg-opacity-20 text-white px-4 py-2 rounded-md hover:bg-opacity-30 transition backdrop-blur-sm"
        >
          ← Back to Home
        </Link>
      </div>
    </section>
  );
};

export default AuthPage;