import { AppProvider } from "./contexts/AppContext";
import { useApp } from "./contexts/AppContext";
import LandingPage from "./components/LandingPage";
import Home from "./components/home";
import { Toaster } from "@/components/ui/toaster";

function AppContent() {
  const { showLanding } = useApp();

  if (showLanding) {
    return <LandingPage />;
  }

  return <Home />;
}

function App() {
  return (
    <AppProvider>
      <AppContent />
      <Toaster />
    </AppProvider>
  );
}

export default App;
