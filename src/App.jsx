import './css/App.css';
import Auth from './pages/Auth'
import Favorites from './pages/Favorites';
import Home from './pages/Home';
import { Routes, Route } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieContext";
import { AuthProvider } from './contexts/AuthContext';
import NavBar from "./components/NavBar";
import ProtectedRoute from "./components/ProtectedRoute"

function App() {
  return (
    <AuthProvider>
      <MovieProvider>
        <NavBar/>
        <main className="main-content">
          <Routes>
            {/* Public */}
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<Auth />}/>

            {/* Private */}
            <Route path="/favorites" element={
              <ProtectedRoute>
                <Favorites></Favorites>
              </ProtectedRoute>
            }/>
          </Routes>
        </main>
      </MovieProvider>
    </AuthProvider>
  );
}

export default App
