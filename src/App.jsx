import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router';
import { LoginPage } from './pages/LoginPage';
import { RecipeListPage } from './pages/RecipeListPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>} />
        <Route path='/recipes' element={<RecipeListPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
