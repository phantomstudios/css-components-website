import { Link } from "@tanstack/react-router";

import { NotFoundWrapper } from "./styles";

interface Props {
  text: string;
}

const NotFound = ({ text }: Props) => {
  return (
    <NotFoundWrapper>
      <h2>{text}</h2>
      <Link to="/">Go home</Link>
    </NotFoundWrapper>
  );
};

export default NotFound;
