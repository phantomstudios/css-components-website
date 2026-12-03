import { Outlet, createFileRoute } from "@tanstack/react-router";

import { Container } from "@/layouts/Page/styles";
import { DocsProvider } from "@/contexts/docs";
import DocsNav from "@/components/DocsNav";
import DocsContents from "@/components/DocsContents";
import NotFound from "@/components/404";

export const Route = createFileRoute("/docs")({
  component: DocsLayout,
  notFoundComponent: DocNotFound,
});

function DocsLayout() {
  return (
    <DocsProvider>
      <DocsNav>
        <DocsContents />
      </DocsNav>
      <Outlet />
    </DocsProvider>
  );
}

function DocNotFound() {
  return (
    <Container sideBar>
      <NotFound text="Uh oh! This document couldn't be found. 🤷‍♂️" />
    </Container>
  );
}
