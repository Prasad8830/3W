import './App.css';
import { useContext, useState } from 'react';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Composer from './components/Composer';
import Feed from './components/Feed';

function App() {
  const { user, token, loading } = useContext(AuthContext);
  const [showSignup, setShowSignup] = useState(false);

  if (loading) {
    return <div className="loader">Loading...</div>;
  }

  if (!user) {
    return showSignup ? (
      <Signup onSwitchToLogin={() => setShowSignup(false)} />
    ) : (
      <Login onSwitchToSignup={() => setShowSignup(true)} />
    );
  }

  return (
    <div className="app-container">
      <Sidebar user={user} />
      <main className="main">
        <Header user={user} />
        <Composer token={token} />
        <Feed token={token} />
      </main>
    </div>
  );
}

export default App;
