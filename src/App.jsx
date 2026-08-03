import React, { lazy, Suspense } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import SkeletonLoader from './components/SkeletonLoader';
import { ThemeProvider } from './context/ThemeContext';

// Lazy loading pages
const Home = lazy(() => import('./pages/Home'));
const Explore = lazy(() => import('./pages/Explore'));
const Departments = lazy(() => import('./pages/Departments'));
const DepartmentDetails = lazy(() => import('./pages/DepartmentDetails'));
const Faculty = lazy(() => import('./pages/Faculty'));
const Campus = lazy(() => import('./pages/Campus'));
const FacilityDetails = lazy(() => import('./pages/FacilityDetails'));
const Events = lazy(() => import('./pages/Events'));
const Gallery = lazy(() => import('./pages/Gallery'));
const Contact = lazy(() => import('./pages/Contact'));
const Techfest = lazy(() => import('./pages/Techfest'));
const Gamon = lazy(() => import('./pages/Gamon'));
const AdmissionInquiry = lazy(() => import('./pages/AdmissionInquiry'));

function App() {
  return (
    <ThemeProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-navy-dark text-slate-800 dark:text-slate-100 transition-colors duration-300">
          <Navbar />
          <main className="flex-grow">
            <Suspense fallback={<SkeletonLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/explore" element={<Explore />} />
                <Route path="/departments" element={<Departments />} />
                <Route path="/departments/:id" element={<DepartmentDetails />} />
                <Route path="/faculty" element={<Faculty />} />
                <Route path="/campus" element={<Campus />} />
                <Route path="/campus/:id" element={<FacilityDetails />} />
                <Route path="/events" element={<Events />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/techfest" element={<Techfest />} />
                <Route path="/gamon" element={<Gamon />} />
                <Route path="/admission-inquiry" element={<AdmissionInquiry />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
