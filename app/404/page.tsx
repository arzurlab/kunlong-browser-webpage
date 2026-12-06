import NotFound from "../not-found";

export const metadata = {
  title: "404 Not Found — Kunlong",
  description: "The requested page could not be found.",
};

export default function Custom404Page() {
  return <NotFound />;
}
