import { useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { Navigation } from "./components/Navigation";
import { Home } from "./pages/Home";
import { LegalChat } from "./pages/LegalChat";
import { DocumentGenerator } from "./pages/DocumentGenerator";
import { DocumentSummarizer } from "./pages/DocumentSummarizer";
import { LawInformation } from "./pages/LawInformation";
import { AuthPage } from "./pages/AuthPage"; // ✅ THIS is what you need
// ✅ Main content with auth handling
function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState("home");

  // ⏳ Loading screen
  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  // 🔐 Not logged in → show login/signup page
  if (!user) {
    return <AuthPage/>;
  }

  // ✅ Render pages
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <Home onNavigate={setCurrentPage} />;
      case "chat":
        return <LegalChat />;
      case "generator":
        return <DocumentGenerator />;
      case "summarizer":
        return <DocumentSummarizer />;
      case "law-info":
        return <LawInformation />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

// ✅ Root App
function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
/*import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { LegalChat } from './pages/LegalChat';
import { DocumentGenerator } from './pages/DocumentGenerator';
import { DocumentSummarizer } from './pages/DocumentSummarizer';
import { LawInformation } from './pages/LawInformation';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={setCurrentPage} />;
      case 'chat':
        return <LegalChat />;
      case 'generator':
        return <DocumentGenerator />;
      case 'summarizer':
        return <DocumentSummarizer />;
      case 'law-info':
        return <LawInformation />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
      {renderPage()}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
    <AppContent />
</AuthProvider>
     
  );
}

export default App;*/