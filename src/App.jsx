import Beams from './Beams';
import './App.css';
import Header from './components/Header'
import MainPage from './pages/MainPage';

function App() {
  return (
    <>
      <Header />
      <div style={{
        width: '100vw',
        height: '100vh',
        position: 'fixed', // stays behind content
        top: 0,
        left: 0,
        zIndex: -1 // push behind everything
      }}>
        <Beams
          beamWidth={2}
          beamHeight={15}
          beamNumber={12}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>

      {/* Your page content here */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <MainPage />

      </div>
    </>
  );
}

export default App;
