import { Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Scripts from './pages/Scripts';
import Log from './pages/Log';
import Dashboard from './pages/Dashboard';
import Privacy from './pages/Privacy';
import About from './pages/About';
import { getDeviceId } from './utils/deviceId';
import { AppContext } from './context/AppContext';

function App() {
  const [deviceId, setDeviceId] = useState<string>('');
  const [selectedState, setSelectedState] = useState<string>('');
  const [zipCode, setZipCode] = useState<string>('');

  useEffect(() => {
    setDeviceId(getDeviceId());
    const savedState = localStorage.getItem('civicPressure_state');
    const savedZip = localStorage.getItem('civicPressure_zip');
    if (savedState) setSelectedState(savedState);
    if (savedZip) setZipCode(savedZip);
  }, []);

  const updateLocation = (state: string, zip: string) => {
    setSelectedState(state);
    setZipCode(zip);
    localStorage.setItem('civicPressure_state', state);
    localStorage.setItem('civicPressure_zip', zip);
  };

  return (
    <AppContext.Provider value={{ deviceId, selectedState, zipCode, updateLocation }}>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/scripts" element={<Scripts />} />
          <Route path="/log" element={<Log />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </AppContext.Provider>
  );
}

export default App;
