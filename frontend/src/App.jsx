import "./App.css";
import Note from "./components/notes/note";

const App = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-slate-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              My<span className="text-blue-600">Notes</span>
            </h1>
            <p className="mt-2 text-slate-500 font-medium">Capture your thoughts, organized and simple.</p>
          </div>
          <div className="hidden sm:block">
            <div className="bg-white/50 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full shadow-sm text-sm font-medium text-slate-600">
              Personal Workspace
            </div>
          </div>
        </header>
        
        <main className="relative">
          <Note />
        </main>

        <footer className="mt-20 pt-8 border-t border-slate-200 text-center text-slate-400 text-sm">
          &copy; {new Date().getFullYear()} QuickNotes. Built with ❤️ and Tailwind 4.
        </footer>
      </div>
    </div>
  );
};

export default App;