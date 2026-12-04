import { BrowserRouter, Routes, Route } from 'react-router';
import { LoginPage } from './pages/Login/LoginPage';
import { RecipeListPage } from './pages/RecipeList/RecipeListPage';
import { ComponentsPage } from './pages/Dev/ComponentsPage';


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<LoginPage/>} />
        <Route path='/recipes' element={<RecipeListPage />} />
        <Route path='/dev/components' element={<ComponentsPage />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App
