import { UnauthorizedView } from "@/components/errors/UnauthorizedView";

export const metadata = {
  title: "401 Unauthorized — Kunlong",
  description: "Authorization is required to access this page.",
};

export default function Unauthorized() {
  return <UnauthorizedView />;
}
