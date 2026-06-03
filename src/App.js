import { Route, Routes, BrowserRouter } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './components/Indx';
import About from './components/about';
import Members from './components/members';
import Activities from './components/activities';
import Join from './components/join';
import Thank from './components/thank';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/members" element={<Members />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/join" element={<Join />} />
          <Route path="/thank" element={<Thank />} />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
