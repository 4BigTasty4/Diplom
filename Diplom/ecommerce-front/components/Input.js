import styled from "styled-components";

const StyledInput = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 16px;
  color: #111;
  background-color: #fff;
  transition: border-color 0.2s ease;
  box-sizing: border-box;
  margin-bottom: 10px;

  &:focus {
    outline: none;
    border-color: #111;
  }

  &::placeholder {
    color: #999;
  }

  @media (max-width: 480px) {
    font-size: 14px;
    padding: 10px 14px;
  }
`;

export default StyledInput;
