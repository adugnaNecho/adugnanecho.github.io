import { lazy, Suspense } from "react";
import App from "./App.jsx";

const Admin = lazy(() => import("./Admin.jsx"));
const isAdminRoute = ["/admin", "/admin/"].includes(window.location.pathname);
const Page = isAdminRoute ? Admin : App;

function Root() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Page />
    </Suspense>
  );
}

export default Root;
