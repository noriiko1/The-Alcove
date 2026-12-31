import { MissingPage } from "../components/MissingPage";
import { site } from "../content/site";

export function meta() {
  return [{ title: `Missing page | ${site.title}` }, { name: "robots", content: "noindex" }];
}

export default MissingPage;
