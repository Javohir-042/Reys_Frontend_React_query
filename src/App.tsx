import Header from './components/Header';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Flights } from './pages/Flights';
import { Users } from './pages/Users';

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path='/' element={<Navigate to="/flights" />} />
        <Route path='/flights' element={<Flights />} />

        <Route path='/users' element={<Users />} />
      </Routes>
    </div>
  );
}

export default App;