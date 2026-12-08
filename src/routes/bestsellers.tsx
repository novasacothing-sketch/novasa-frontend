import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bestsellers")({
  beforeLoad: () => {
    throw redirect({ to: "/shop" });
  },
});