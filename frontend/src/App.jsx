import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Movies from './pages/Movies';
import Music from './pages/Music';
import Videos from './pages/Videos';
import Learning from './pages/Learning';
import Chat from './pages/Chat';
import AIPage from './pages/AIPage';
import Games from './pages/Games';
import Download from './pages/Download';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="movies" element={<Movies />} />
          <Route path="music" element={<Music />} />
          <Route path="videos" element={<Videos />} />
          <Route path="learning" element={<Learning />} />
          <Route path="chat" element={<Chat />} />
          <Route path="ai" element={<AIPage />} />
          <Route path="games" element={<Games />} />
          <Route path="download" element={<Download />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
