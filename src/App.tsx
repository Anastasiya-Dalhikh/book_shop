import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import HomePage from './components/pages/HomePage';
import FavoritesPage from './components/pages/FavoritesPage';
import SearchPage from './components/pages/SearchPage';
import BookPage from './components/pages/BookPage/BookPage';
import CartPage from './components/pages/CartPage/CartPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="cart" element={<CartPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="book/:id" element={<BookPage />} /> 
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;