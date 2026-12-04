import { ParentProps } from "@/types/base";
import HamburgerIcon from "@/icons/Hamburger.svg";
import { useDocs } from "@/contexts/docs";

import { DocsNavToggle, DocsNavTopbar, DocsNavWrapper } from "./styles";

const DocsNav = ({ children }: ParentProps) => {
  const { open, setOpen } = useDocs();

  return (
    <>
      <DocsNavTopbar>
        <DocsNavToggle onClick={() => setOpen(!open)}>
          <img
            src={HamburgerIcon}
            alt="Toggle navigation"
            width={21}
            height={19}
          />
        </DocsNavToggle>
      </DocsNavTopbar>
      <DocsNavWrapper open={open}>{children}</DocsNavWrapper>
    </>
  );
};

export default DocsNav;
