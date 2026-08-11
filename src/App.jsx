import { useState } from 'react';
import Layout from './components/Layout';
import DancingCat from './components/DancingCat';
import AnimationControls from './components/AnimationControls';
import { useAnimation } from './hooks/useAnimation';
import './App.css';

function App() {
  const { isPlaying, toggle } = useAnimation(true);
  const [speed, setSpeed] = useState(1);

  return (
    <Layout>
      <DancingCat isPlaying={isPlaying} speed={speed} />
      <AnimationControls
        isPlaying={isPlaying}
        onToggle={toggle}
        speed={speed}
        onSpeedChange={setSpeed}
      />
    </Layout>
  );
}

export default App;
