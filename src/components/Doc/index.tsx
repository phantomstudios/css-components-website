import type { DocEntry } from "@/content";
import { components } from "@/components/MDXComponents";

import { Description, DocWrapper } from "./styles";

interface Props {
  doc: DocEntry;
}

const Doc = ({ doc }: Props) => {
  const {
    Component,
    frontmatter: { title, description },
  } = doc;

  return (
    <DocWrapper>
      <h1>{title}</h1>
      {description && <Description>{description}</Description>}
      <Component components={components} />
    </DocWrapper>
  );
};

export default Doc;
