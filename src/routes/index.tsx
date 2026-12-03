import { GoArrowRight } from "react-icons/go";
import { FaGithub } from "react-icons/fa";
import { Link, createFileRoute } from "@tanstack/react-router";

import { getPackageVersionFn } from "@/services/npm";
import { Container, Hero, Version } from "@/layouts/Page/styles";
import { codeExample, features, githubLink, stats } from "@/content/static";
import { getAllDocsCategories } from "@/content";
import Stats from "@/components/Stats";
import HeroFeatures from "@/components/HeroFeatures";
import Footer from "@/components/Footer";
import CodeExample from "@/components/CodeExample";
import CodeClipboard from "@/components/CodeClipboard";

const categories = getAllDocsCategories();
const first = categories[0]?.docs[0];

export const Route = createFileRoute("/")({
  loader: () => getPackageVersionFn({ data: "@phantomstudios/css-components" }),
  component: Home,
});

function Home() {
  const version = Route.useLoaderData();

  return (
    <Container>
      <Hero id="hero">
        <img src="/logo.svg" alt="CSS Components" width={64} height={64} />
        <h1>
          Clean and logical
          <br />
          React styling with
          <br />
          <span>CSS Components</span>
        </h1>
        <p>
          Not another styling system, but a lightweight utility to compose CSS
          styles into standard React.JS components.
        </p>
        <ul>
          <li>
            <Link to="/docs/$slug" params={{ slug: first.slug }}>
              <GoArrowRight /> Documentation
            </Link>
          </li>
          <li>
            <a href={githubLink} rel="external noreferrer" target="_blank">
              <FaGithub />
              GitHub
            </a>
          </li>
        </ul>
        <CodeClipboard text="npm i @phantomstudios/css-components" />
        {version && (
          <Version>
            Currently <strong>v{version}</strong>
          </Version>
        )}
      </Hero>
      <CodeExample {...codeExample} />
      <HeroFeatures features={features} />
      <Stats stats={stats} />
      <Footer />
    </Container>
  );
}
