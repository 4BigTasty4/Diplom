"use client";

import Link from "next/link";
import styled, { css } from "styled-components";

const sizes = {
  s: "6px 14px",
  m: "8px 20px",
  l: "10px 26px",
};

const ButtonLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  border: 1px solid transparent;
  padding: ${({ size = "m" }) => sizes[size] || sizes.m};
  transition: background-color 0.15s ease, color 0.15s ease,
    border-color 0.15s ease, transform 0.1s ease;
  text-decoration: none;

  ${({ $primary }) =>
    $primary &&
    css`
      background-color: #111;
      color: #fff;
      border-color: #111;
      text-decoration: underline;
      text-decoration-color: #fff;
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;

      &:hover {
        background-color: #000;
        border-color: #000;
        transform: translateY(-1px);
      }
    `}

  ${({ $outline }) =>
    $outline &&
    css`
      background-color: transparent;
      color: #111;
      border-color: #111;

      &:hover {
        background-color: #111;
        color: #fff;
      }
    `}

  ${({ $outline, $white }) =>
    $outline &&
    $white &&
    css`
      background-color: transparent;
      color: #fff;
      border-color: #fff;

      &:hover {
        background-color: #fff;
        color: #111;
      }
    `}
`;

export default ButtonLink;
