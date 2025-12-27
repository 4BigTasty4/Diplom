"use client";

import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css?family=Roboto&display=swap');
  
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    padding: 0;
    margin: 0;
    font-family: 'Roboto', sans-serif;
    background-color: #fff;
    min-height: 100%;
  }

  body {
    min-height: 100vh;
    overflow-x: hidden;
  }

  /* Scrollbar styling (most Chromium-based browsers) */
  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: #e5e5e5;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #b0b0b0;
    border-radius: 5px;
    border: 2px solid #e5e5e5;
  }

  /* Firefox scrollbar colors */
  * {
    scrollbar-color: #b0b0b0 #e5e5e5;
    scrollbar-width: thin;
  }
`;

export default GlobalStyles;