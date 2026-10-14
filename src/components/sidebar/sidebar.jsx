import { NavLink } from "react-router-dom";

function Sidebar() {
  const getLinkClass = ({ isActive }) =>
    isActive
      ? "sidebar-link sidebar-link-active"
      : "sidebar-link";

  return (
    <aside className="sidebar">
      <div>
        <div className="brand">
          FURNI<span>ADMIN</span>
        </div>

        <p className="sidebar-caption">
          React Query Training
        </p>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/products" className={getLinkClass}>
          <span className="sidebar-icon">P</span>
          Products
        </NavLink>

        <NavLink to="/categories" className={getLinkClass}>
          <span className="sidebar-icon">C</span>
          Categories
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        UI only — students connect the API
      </div>
    </aside>
  );
}

export default Sidebar;
