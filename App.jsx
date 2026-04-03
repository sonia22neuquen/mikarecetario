import { BrowserRouter as Router, Routes, Route, ScrollRestoration } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import RecipeDetail from './pages/RecipeDetail';
import Favorites from './pages/Favorites';
import Planner from './pages/Planner';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/recetas" element={<Catalog />} />
            <Route path="/recetas/:id" element={<RecipeDetail />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/planner" element={<Planner />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
