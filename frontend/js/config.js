// Update this to your deployed backend URL after deployment.
// Example: 'https://your-backend.onrender.com/api'
const API_BASE_URL = (() => {
  const isLocal = ['localhost', '127.0.0.1'].includes(window.location.hostname);
  return isLocal ? 'http://localhost:5000/api' : 'https://YOUR-BACKEND-URL.onrender.com/api';
})();
