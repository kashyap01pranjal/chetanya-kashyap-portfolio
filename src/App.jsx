import React, { useState, useEffect, Component } from 'react';
import { CanvasContainer } from './components/3d/CanvasContainer';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { Navbar } from './components/ui/Navbar';
import { QuickNav } from './components/ui/QuickNav';
import { QuickConnect } from './components/ui/QuickConnect';
import { PersonaModal } from './components/ui/PersonaModal';
import { ProductModal } from './components/ui/ProductModal';
import { RecruiterDrawer } from './components/ui/RecruiterDrawer';
import { WebGLFallback } from './components/ui/WebGLFallback';
import { usePortfolioStore } from './store/portfolioStore';

// WebGL Capability Check per Master Spec
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

// Error Boundary wrapper for WebGL context
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.warn("WebGL Error caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return <WebGLFallback onRetry={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}

export default function App() {
  const [webGLSupported, setWebGLSupported] = useState(true);
  const { isEntered, setEntered } = usePortfolioStore();

  useEffect(() => {
    setWebGLSupported(isWebGLAvailable());
  }, []);

  if (!webGLSupported) {
    return <WebGLFallback onRetry={() => setWebGLSupported(isWebGLAvailable())} />;
  }

  return (
    <WebGLErrorBoundary>
      <main className="relative w-screen h-screen overflow-hidden bg-studio-bg selection:bg-studio-blue selection:text-white">
        {/* 3D WebGL Scene Canvas */}
        <CanvasContainer />

        {/* HTML Boot Screen overlay until user enters system */}
        {!isEntered && <LoadingScreen onEnter={() => setEntered(true)} />}

        {/* HTML Interface & UI Overlay Stack */}
        <Navbar />
        <RecruiterDrawer />
        <QuickNav />
        <QuickConnect />
        <PersonaModal />
        <ProductModal />
      </main>
    </WebGLErrorBoundary>
  );
}
