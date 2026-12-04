import { Link, useLocation } from "@tanstack/react-router";

import { useDocs } from "@/contexts/docs";

import { Docs, List } from "./styles";

interface Doc {
  title: string;
  docs: {
    title: string;
    slug: string;
  }[];
}

interface Props {
  categories: Doc[];
}

const NavLinks = ({ categories }: Props) => {
  const pathName = useLocation({ select: (location) => location.pathname });
  const { setOpen } = useDocs();

  return (
    <>
      {categories.map((category, i) => (
        <li key={i}>
          <h2>{category.title}</h2>
          <Docs>
            {category.docs.map((doc) => (
              <List active={pathName === `/docs/${doc.slug}`} key={doc.slug}>
                <Link
                  to="/docs/$slug"
                  params={{ slug: doc.slug }}
                  onClick={() => {
                    setOpen(false);
                  }}
                >
                  {doc.title}
                </Link>
              </List>
            ))}
          </Docs>
        </li>
      ))}
    </>
  );
};

export default NavLinks;
