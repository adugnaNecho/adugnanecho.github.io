import { Studio } from "sanity";
import config from "../sanity.config.js";

function AdminStudio() {
  return <Studio config={config} />;
}

export default AdminStudio;
