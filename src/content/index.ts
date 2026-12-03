import type { ComponentType } from "react";

import type { MDXComponents } from "mdx/types";

import { sortByIndex } from "@/utils/array";
import type { Frontmatter } from "@/types/frontmatter";

export interface Category {
  title: string;
  docs: Frontmatter[];
}

export interface DocEntry {
  frontmatter: Frontmatter;
  Component: ComponentType<{ components?: MDXComponents }>;
}

interface DocModule {
  default: ComponentType<{ components?: MDXComponents }>;
  frontmatter: Omit<Frontmatter, "slug">;
}

const docModules = import.meta.glob<DocModule>("../../data/docs/*.mdx", {
  eager: true,
});

const allDocs: DocEntry[] = Object.entries(docModules)
  .map(([filePath, mod]) => {
    const slug =
      filePath
        .split("/")
        .pop()
        ?.replace(/\.mdx$/, "") ?? "";
    return {
      frontmatter: {
        ...mod.frontmatter,
        slug,
      },
      Component: mod.default,
    };
  })
  .sort((a, b) => sortByIndex(a.frontmatter, b.frontmatter));

const docsBySlug = new Map<string, DocEntry>(
  allDocs.map((doc) => [doc.frontmatter.slug, doc]),
);

export const getAllDocs = (): DocEntry[] => allDocs;

export const getAllFrontmatter = (): Frontmatter[] =>
  allDocs.map((doc) => doc.frontmatter);

export const getAllDocsCategories = (): Category[] => {
  return getAllFrontmatter().reduce((acc, doc) => {
    const category = doc.category || "Other";
    const foundCategory = acc.find((cat) => cat.title === category);

    if (foundCategory) {
      foundCategory.docs.push(doc);
    } else {
      acc.push({
        title: category,
        docs: [doc],
      });
    }
    return acc;
  }, [] as Category[]);
};

export const getDocBySlug = (slug: string): DocEntry | undefined => {
  return docsBySlug.get(slug);
};

export const getDocFrontmatterBySlug = (
  slug: string,
): Frontmatter | undefined => {
  return docsBySlug.get(slug)?.frontmatter;
};
