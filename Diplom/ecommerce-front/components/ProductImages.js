"use client";

import styled from "styled-components";
import { useState } from "react";

const Image = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const BigImage = styled.img`
  width: 100%;
  max-width: 100%;
  max-height: 260px;
  object-fit: contain;

  @media (max-width: 768px) {
    max-height: 220px;
  }

  @media (max-width: 480px) {
    max-height: 190px;
  }
`;

const ImageButtons = styled.div`
  display: flex;
  gap: 10px;
  flex-grow: 0;
  margin-top: 10px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    justify-content: center;
  }
`;

const ImageButton = styled.button`
  border: 2px solid ${(props) => (props.$active ? "#111" : "#ccc")};
  background-color: #fff;
  height: 40px;
  padding: 2px;
  cursor: pointer;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.15s ease, transform 0.1s ease;

  &:hover {
    border-color: #111;
    transform: translateY(-1px);
  }
`;

const BigImageWrapper = styled.div`
  text-align: center;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export default function ProductImages({ images = [] }) {
  const [activeImage, setActiveImage] = useState(images?.[0] || null);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <>
      <BigImageWrapper>
        {activeImage && <BigImage src={activeImage} alt="" />}
      </BigImageWrapper>
      <ImageButtons>
        {images.map((image) => (
          <ImageButton
            key={image}
            type="button"
            $active={image === activeImage}
            onClick={() => setActiveImage(image)}
          >
            <Image src={image} alt="" />
          </ImageButton>
        ))}
      </ImageButtons>
    </>
  );
}


