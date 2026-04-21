import { Routes, Route } from 'react-router-dom';
import CharactersListPage from '../pages/CharactersListPage';
import CharacterDetailPage from '../pages/CharacterDetailPage';
import CharacterByLocationPage from '../pages/CharacterByLocationPage';

function AppRoutes() {
    return (
        <Routes>
        <Route path="/" element={<CharactersListPage />} />
        <Route path="/character/:id" element={<CharacterDetailPage />} />
        <Route path="/locations" element={<CharacterByLocationPage />} />
        </Routes>
    );
}

export default AppRoutes;