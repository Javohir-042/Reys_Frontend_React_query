import { Link, useLocation } from "react-router-dom";

function Header() {
  const loc = useLocation();
  const linkStyle = (path: String) =>
    loc.pathname === path
      ? "text-blue-600 font-bold border-b-2 border-blue-600 pb-1"
      : "text-gray-500 hover:text-blue-500";

  return (
    <header className="bg-white border-b p-4 flex justify-around items-center px-10 shadow-sm">
      <h1 className="text-blue-700 font-black text-xl italic">AIRPORT</h1>
      <nav className="flex gap-8 text-sm uppercase tracking-widest font-medium">
        <Link to="/users" className={linkStyle("/users")}>
          Users
        </Link>
        <Link to="/flights" className={linkStyle("/flights")}>
          Flights
        </Link>
      </nav>
    </header>
  );
}

export default Header;
