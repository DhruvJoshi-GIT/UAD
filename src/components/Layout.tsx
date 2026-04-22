import { NavLink, Outlet, Link } from "react-router-dom";

const nav = [
  { to: "/upload", label: "Upload" },
  { to: "/mapping", label: "Mapping" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/recommendations", label: "Recommendations" },
  { to: "/summary", label: "Summary" },
];

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-rule bg-white">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link to="/" className="font-semibold tracking-tight">
            Unbiased AI Decision
          </Link>
          <nav className="flex gap-5 text-sm text-mute">
            {nav.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                className={({ isActive }) =>
                  isActive ? "text-ink font-medium" : "hover:text-ink"
                }
              >
                {n.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <Outlet />
        </div>
      </main>
      <footer className="border-t border-rule text-xs text-mute">
        <div className="max-w-6xl mx-auto px-6 h-10 flex items-center justify-between">
          <span>UAD — UI reference (Stitch rebuild target)</span>
          <span>Measure · Flag · Fix</span>
        </div>
      </footer>
    </div>
  );
}
