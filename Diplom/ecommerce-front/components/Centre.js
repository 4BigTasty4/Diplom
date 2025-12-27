"use client";

import styled from "styled-components";

const StyledDiv = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;

  @media (max-width: 768px) {
    padding: 0 15px;
  }

  @media (max-width: 480px) {
    padding: 0 10px;
  }
`;

export default function Center({children}) {
  return (
    <StyledDiv>{children}</StyledDiv>
  );
}

