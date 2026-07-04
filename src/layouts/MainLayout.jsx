import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />

      <Navbar />

      <main className="grow bg-slate-50">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}