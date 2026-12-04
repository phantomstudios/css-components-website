import { createFileRoute, notFound } from "@tanstack/react-router";

import { Container } from "@/layouts/Page/styles";
import { getDocBySlug, getDocFrontmatterBySlug } from "@/content";
import Doc from "@/components/Doc";
import NotFound from "@/components/404";

export const Route = createFileRoute("/docs/$slug")({
  loader: ({ params }) => {
    const frontmatter = getDocFrontmatterBySlug(params.slug);
    if (!frontmatter) throw notFound();
    return frontmatter;
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} | CSS Components`
      : "CSS Components";
    return {
      meta: [
        { title },
        { property: "og:title", content: title },
        ...(loaderData?.description
          ? [
              { name: "description", content: loaderData.description },
              { property: "og:description", content: loaderData.description },
            ]
          : []),
      ],
    };
  },
  component: DocsPage,
  notFoundComponent: DocNotFound,
});

function DocsPage() {
  const { slug } = Route.useParams();
  const doc = getDocBySlug(slug);
  if (!doc) return <DocNotFound />;

  return (
    <Container sideBar>
      <Doc doc={doc} />
    </Container>
  );
}

function DocNotFound() {
  return (
    <Container sideBar>
      <NotFound text="Uh oh! This document couldn't be found. 🤷‍♂️" />
    </Container>
  );
}
