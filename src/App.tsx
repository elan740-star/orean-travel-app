import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import CategoryDetailPage from './pages/CategoryDetailPage'
import AskPage from './pages/AskPage'
import VocabularyPage from './pages/VocabularyPage'
import StoriesPage from './pages/StoriesPage'
import StoryDetailPage from './pages/StoryDetailPage'
import MyPage from './pages/MyPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="hoc" element={<CategoriesPage />} />
        <Route path="hoc/:category" element={<CategoryDetailPage />} />
        <Route path="hoi-dap" element={<AskPage />} />
        <Route path="tu-vung" element={<VocabularyPage />} />
        <Route path="cau-chuyen" element={<StoriesPage />} />
        <Route path="cau-chuyen/:id" element={<StoryDetailPage />} />
        <Route path="toi" element={<MyPage />} />
      </Route>
    </Routes>
  )
}

export default App
