import { NuqsAdapter } from 'nuqs/adapters/react';
import { HelmetProvider } from 'react-helmet-async';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Home from './pages/Home';
import ScrollToTop from './components/ui/ScrollToTop';
import Services from './pages/Services';
import Government from './pages/Government';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import NotFound from './pages/NotFound';

const About = lazy(() => import('./pages/About'));
const Directory = lazy(() => import('./pages/Directory'));
const Transparency = lazy(() => import('./pages/Transparency'));
const Culture = lazy(() => import('./pages/Culture'));
const Document = lazy(() => import('./pages/Document'));
const InteractiveMap = lazy(() => import('./pages/InteractiveMap'));
const DirectoryDetail = lazy(() => import('./pages/DirectoryDetail'));
const RecordDetail = lazy(() => import('./pages/RecordDetail'));

function App() {
  return (
    <HelmetProvider>
      <Router>
        <NuqsAdapter>
          <div className="flex min-h-screen flex-col bg-paper text-ink-body">
            <Navbar />
            <ScrollToTop />
            <div id="page-content" tabIndex={-1} className="flex-grow">
              <Suspense
                fallback={
                  <main
                    role="status"
                    aria-live="polite"
                    className="civic-container py-12 md:py-16"
                  >
                    <div className="max-w-xl border border-rule border-l-4 border-l-info-border bg-info-bg p-6">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.08em] text-ink-muted">
                        Loading
                      </p>
                      <p className="mt-2 font-display text-lg font-semibold text-ink">
                        Loading page content…
                      </p>
                      <p className="mt-1 text-sm text-ink-body">
                        Preparing the requested Angeles City guide.
                      </p>
                    </div>
                  </main>
                }
              >
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/directory" element={<Directory />} />
                  <Route
                    path="/directory/:type/:id"
                    element={<DirectoryDetail />}
                  />
                  <Route
                    path="/government/barangays"
                    element={<Directory barangaysOnly />}
                  />
                  <Route
                    path="/government/barangays/:id"
                    element={<DirectoryDetail barangay />}
                  />
                  <Route path="/transparency" element={<Transparency />} />
                  <Route path="/transparency/:id" element={<RecordDetail />} />
                  <Route path="/map" element={<InteractiveMap />} />
                  <Route path="/culture" element={<Culture />} />
                  <Route
                    path="/contact"
                    element={
                      <Document
                        categoryType="government"
                        categoryOverride="city-guide"
                        slugOverride="contact"
                      />
                    }
                  />
                  <Route
                    path="/accessibility"
                    element={
                      <Document
                        categoryType="government"
                        categoryOverride="city-guide"
                        slugOverride="accessibility"
                      />
                    }
                  />
                  <Route path="/search" element={<Services />} />
                  <Route path="/services/:category" element={<Services />} />
                  <Route path="/services" element={<Services />} />
                  <Route
                    path="/services/:category/:documentSlug"
                    element={<Document categoryType="service" />}
                  />
                  <Route
                    path="/government/:category"
                    element={<Government />}
                  />
                  <Route path="/government" element={<Government />} />
                  <Route
                    path="/government/:category/:documentSlug"
                    element={<Document categoryType="government" />}
                  />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </div>
            <Footer />
          </div>
        </NuqsAdapter>
      </Router>
    </HelmetProvider>
  );
}

export default App;
