import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/collections/$slug")({
  beforeLoad: ({ params }) => {
    const slug = params.slug.trim().toLowerCase();
    if (slug === "pants-and-shorts" || slug === "accessories") {
      throw redirect({ to: "/shop" });
    }
    throw redirect({ to: "/shop", search: { category: params.slug } });
  },
});