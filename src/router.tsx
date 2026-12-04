import { createRouter } from "@tanstack/react-router";

import NotFoundComponent from "@/components/404";

import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultNotFoundComponent: () => (
      <NotFoundComponent text="Uh oh! This page couldn't be found. 🤷‍♂️" />
    ),
  });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
