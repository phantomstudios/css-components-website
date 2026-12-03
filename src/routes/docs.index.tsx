import { createFileRoute, notFound } from "@tanstack/react-router";

import { Container } from "@/layouts/Page/styles";
import NotFound from "@/components/404";

export const Route = createFileRoute("/docs/")({
  loader: () => {
    throw notFound();
  },
  notFoundComponent: () => (
    <Container sideBar>
      <NotFound text="Uh oh! This document couldn't be found. 🤷‍♂️" />
    </Container>
  ),
});
