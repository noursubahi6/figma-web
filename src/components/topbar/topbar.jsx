import { Button } from "@base-ui/react";
import { Link } from "react-router-dom";

function Topbar() {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Training Dashboard</p>
        <h1>Furniture Store</h1>
      </div>

      <div className="admin-chip">
        <span className="admin-avatar">A</span>
        <Link to="/login">
          <Button className="text-sm bg-[#91a69c] rounded p-2 ">Log in</Button>
        </Link>{" "}
        <div>
          <strong>Admin</strong>
          <small>Student Project</small>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
