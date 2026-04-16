import { Toaster } from 'react-hot-toast';
import Header from './Header';
import Footer from './Footer';
import Chatbot from '../chatbot/Chatbot';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-dark text-white">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Chatbot />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1f1f1f',
            color: '#fff',
            border: '1px solid #D4AF37',
          },
          success: {
            iconTheme: {
              primary: '#D4AF37',
              secondary: '#000',
            },
          },
          error: {
            iconTheme: {
              primary: '#8B0000',
              secondary: '#fff',
            },
          },
        }}
      />
    </div>
  );
}
