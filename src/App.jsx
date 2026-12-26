import "./App.css";
import { Link, Route, Routes } from "react-router-dom";
import { Homepage } from "./assets/Pages/Homepage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Homepage />} />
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
  );
}

export default App;
