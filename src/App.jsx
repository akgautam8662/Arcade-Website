import "./App.css";
import { useEffect } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { Homepage } from "./assets/Pages/Homepage";
import TopBar from "./assets/components/TopBar";
import CollegeInfoBar from "./assets/components/CollegeInfoBar";
import Navbar from "./assets/components/Navbar";
import Footer from "./assets/components/Footer";
import { getNavigationPages } from "./assets/data/navigation";
import { navigationPageComponents } from "./assets/Pages/navigationPageComponents";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function InteriorPageLayout() {
  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        <TopBar />
        <CollegeInfoBar />
        <Navbar />
      </div>
      <div className="h-28 lg:h-[172px]" aria-hidden="true" />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  const navigationPages = getNavigationPages();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route element={<InteriorPageLayout />}>
          {navigationPages.map(({ href, label }) => {
            const Page = navigationPageComponents[href];
            if (!Page) {
              throw new Error(`No page component registered for "${label}" (${href})`);
            }
            return <Route key={href} path={href} element={<Page />} />;
          })}
        </Route>
        <Route
          path="*"
          element={
            <main className="grid min-h-screen place-items-center bg-slate-50 px-6 text-center">
              <div>
                <h1 className="text-4xl font-bold text-slate-900">Page not found</h1>
                <p className="mt-3 text-slate-600">The page you requested does not exist.</p>
                <Link
                  to="/"
                  className="mt-6 inline-block rounded-md bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                >
                  Return home
                </Link>
              </div>
            </main>
          }
        />
      </Routes>
    </>
  );
}

export default App;
