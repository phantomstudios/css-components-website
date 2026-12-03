declare module "*.mdx" {
  import type { ComponentType } from "react";

  import type { MDXComponents } from "mdx/types";

  import type { Frontmatter } from "@/types/frontmatter";

  export const frontmatter: Omit<Frontmatter, "slug">;
  const MDXContent: ComponentType<{ components?: MDXComponents }>;
  export default MDXContent;
}
