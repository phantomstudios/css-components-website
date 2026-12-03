import { GoX } from "react-icons/go";

import { FooterWrapper, FooterLogos } from "./styles";

const Footer = () => {
  return (
    <FooterWrapper>
      <FooterLogos>
        <a href="#hero">
          <img
            src="/logo.svg"
            alt="CSS Components logo"
            width={32}
            height={32}
          />
        </a>
        <GoX />
        <a href="https://www.phantom.land" target="_blank" rel="noreferrer">
          <img
            src="/phntm-logo.svg"
            alt="Phantom logo"
            width={36}
            height={64}
          />
        </a>
      </FooterLogos>
      <p>
        CSS Components was made with ❤️ at
        <a href="https://www.phantom.land" target="_blank" rel="noreferrer">
          Phantom.land
        </a>
      </p>
    </FooterWrapper>
  );
};

export default Footer;
