import { lazy, Suspense } from "react";

const AdminStudio = lazy(() => import("./AdminStudio.jsx"));
const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || "4ml5e4pg";

function Admin() {
  if (!projectId) {
    return (
      <main className="admin-setup">
        <h1>Website content editor setup</h1>
        <p>
          Add your Sanity project ID and dataset to the Vercel environment
          variables to enable the editor. See the Sanity CMS setup instructions
          in the project README.
        </p>
        <a href="/">Return to the website</a>
      </main>
    );
  }

  return (
    <Suspense fallback={<p className="admin-loading">Loading content editor…</p>}>
      <AdminStudio />
    </Suspense>
  );
}

export default Admin;
