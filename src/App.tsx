// App.tsx — the router shell.
// It defines which page component shows for each URL path.
// Layout wraps everything so the nav bar appears on every page.

import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import DashboardPage from './pages/DashboardPage'
import CreateQuizPage from './pages/CreateQuizPage'
import TakeQuizPage from './pages/TakeQuizPage'
import ActiveRecallPage from './pages/ActiveRecallPage'
import ResultsPage from './pages/ResultsPage'
import ResultDetailPage from './pages/ResultDetailPage'
import MistakeNotebookPage from './pages/MistakeNotebookPage'
import ProgressPage from './pages/ProgressPage'
import HelpPage from './pages/HelpPage'

function App() {
  return (
    <Layout>
      {/* Routes picks the first Route that matches the current URL */}
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/create" element={<CreateQuizPage />} />
        <Route path="/edit/:quizId" element={<CreateQuizPage />} />
        <Route path="/quiz/:quizId" element={<TakeQuizPage />} />
        <Route path="/recall" element={<ActiveRecallPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/results/:attemptId" element={<ResultDetailPage />} />
        <Route path="/mistakes" element={<MistakeNotebookPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/help" element={<HelpPage />} />
      </Routes>
    </Layout>
  )
}

export default App
