import Layout from './layout/Layout'
import { Route, Routes } from 'react-router'
import PageNotFound from './pages/NotFoundPAge/PageNotFound'
import DefaultBoardRedirect from './pages/Boards/DefaultBoardRedirect'
import BoardPage from './pages/Boards/BoardPage'

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<DefaultBoardRedirect />} />
        <Route path="/boards/:boardId/:boardName" element={<BoardPage />} />
      </Route>
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  )
}

export default App
