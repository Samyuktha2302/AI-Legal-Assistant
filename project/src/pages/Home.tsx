import { MessageSquare, FileText, Upload, BookOpen, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const { signOut } = useAuth();

  const features = [
    {
      id: 'chat',
      icon: MessageSquare,
      title: 'Legal Chat Assistant',
      description: 'Get instant answers to your legal questions with our AI-powered chatbot',
      color: 'bg-blue-500',
    },
    {
      id: 'generator',
      icon: FileText,
      title: 'Document Generator',
      description: 'Generate professional legal documents in minutes',
      color: 'bg-green-500',
    },
    {
      id: 'summarizer',
      icon: Upload,
      title: 'Document Summarizer',
      description: 'Upload and summarize lengthy legal documents quickly',
      color: 'bg-purple-500',
    },
    {
      id: 'law-info',
      icon: BookOpen,
      title: 'Law Information',
      description: 'Search and explore legal topics and regulations',
      color: 'bg-orange-500',
    },
  ];

  const benefits = [
    'Access legal guidance 24/7',
    'Save time and money on legal consultations',
    'Generate professional documents instantly',
    'Understand complex legal language easily',
    'Stay informed about your legal rights',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      
      {/* 🔥 Navbar with Logout */}
      <div className="flex justify-end p-4">
        <button
          onClick={signOut}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your AI-Powered Legal Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant legal guidance, generate documents, and understand legal matters with the help of artificial intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <button
                key={feature.id}
                onClick={() => onNavigate(feature.id)}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 text-left group"
              >
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose AI Legal Assistant?
              </h2>
              <p className="text-gray-600 mb-6">
                Our platform combines cutting-edge AI technology with legal expertise to provide accessible and affordable legal assistance for everyone.
              </p>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Get Started Today</h3>
              <p className="mb-6 opacity-90">
                Join thousands of users who trust AI Legal Assistant for their legal needs
              </p>
              <button
                onClick={() => onNavigate('chat')}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition w-full"
              >
                Start Chat Now
              </button>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm">
          <p>
            AI Legal Assistant is designed to provide general legal information and should not replace professional legal advice.
          </p>
        </div>

      </div>
    </div>
  );
}
/*import { MessageSquare, FileText, Upload, BookOpen, CheckCircle } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      id: 'chat',
      icon: MessageSquare,
      title: 'Legal Chat Assistant',
      description: 'Get instant answers to your legal questions with our AI-powered chatbot',
      color: 'bg-blue-500',
    },
    {
      id: 'generator',
      icon: FileText,
      title: 'Document Generator',
      description: 'Generate professional legal documents in minutes',
      color: 'bg-green-500',
    },
    {
      id: 'summarizer',
      icon: Upload,
      title: 'Document Summarizer',
      description: 'Upload and summarize lengthy legal documents quickly',
      color: 'bg-purple-500',
    },
    {
      id: 'law-info',
      icon: BookOpen,
      title: 'Law Information',
      description: 'Search and explore legal topics and regulations',
      color: 'bg-orange-500',
    },
  ];

  const benefits = [
    'Access legal guidance 24/7',
    'Save time and money on legal consultations',
    'Generate professional documents instantly',
    'Understand complex legal language easily',
    'Stay informed about your legal rights',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your AI-Powered Legal Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get instant legal guidance, generate documents, and understand legal matters with the help of artificial intelligence
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <button
                key={feature.id}
                onClick={() => onNavigate(feature.id)}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all border border-gray-100 text-left group"
              >
                <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </button>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-16">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Why Choose AI Legal Assistant?
              </h2>
              <p className="text-gray-600 mb-6">
                Our platform combines cutting-edge AI technology with legal expertise to provide accessible and affordable legal assistance for everyone.
              </p>
              <ul className="space-y-3">
                {benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Get Started Today</h3>
              <p className="mb-6 opacity-90">
                Join thousands of users who trust AI Legal Assistant for their legal needs
              </p>
              <button
                onClick={() => onNavigate('chat')}
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-blue-50 transition w-full"
              >
                Start Chat Now
              </button>
            </div>
          </div>
        </div>

        <div className="text-center text-gray-500 text-sm">
          <p>AI Legal Assistant is designed to provide general legal information and should not replace professional legal advice.</p>
        </div>
      </div>
    </div>
  );
}*/
