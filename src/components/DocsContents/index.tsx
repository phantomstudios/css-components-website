import { Link } from "@tanstack/react-router";

import { getAllDocsCategories } from "@/content";

import NavLinks from "../NavLinks";
import { Categories } from "./styles";

const DocsContents = () => {
  const categories = getAllDocsCategories();

  return (
    <>
      <Link to="/">
        <img src="/logo.svg" alt="CSS Components logo" width={32} height={32} />
      </Link>
      <Categories>
        <NavLinks categories={categories} />
      </Categories>
    </>
  );
};

export default DocsContents;
