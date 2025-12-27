"use client";

import { useState, useEffect } from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import Center from "./Centre";

const CarouselContainer = styled.div`
  background: transparent;
  padding: 60px 0;
  position: relative;
  overflow: hidden;

  @media (max-width: 768px) {
    padding: 40px 0;
  }
`;

const CarouselWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    height: 220px;
  }

  @media (max-width: 480px) {
    height: 180px;
  }
`;

const Slide = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  opacity: ${props => props.$active ? 1 : 0};
  transform: ${props => props.$active ? 'translateX(0) scale(1)' : 'translateX(${props => props.$direction === "next" ? "-100px" : "100px"}) scale(0.9)'};
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: ${props => props.$active ? 'auto' : 'none'};
`;

const ProductLink = styled(Link)`
  text-decoration: none;
  color: inherit;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
`;

const ImageContainer = styled.div`
  position: relative;
  width: 180px;
  height: 180px;
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border-radius: 20px;
  padding: 15px;
  transition: transform 0.3s ease;

  ${Slide}:hover & {
    transform: scale(1.05);
  }

  @media (max-width: 768px) {
    width: 140px;
    height: 140px;
    margin-bottom: 15px;
    padding: 12px;
  }

  @media (max-width: 480px) {
    width: 110px;
    height: 110px;
    margin-bottom: 12px;
    padding: 10px;
  }
`;

const ProductTitle = styled.h2`
  font-size: 22px;
  font-weight: 700;
  color: #111;
  text-align: center;
  margin: 0;
  padding: 0 20px;
  line-height: 1.3;
  letter-spacing: -0.5px;
  transition: all 0.3s ease;

  ${Slide}:hover & {
    color: #333;
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    font-size: 18px;
  }

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const NavButton = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid #e0e0e0;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 20;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover {
    background: #fff;
    border-color: #222;
    transform: translateY(-50%) scale(1.1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:active {
    transform: translateY(-50%) scale(0.95);
  }

  ${props => props.$left ? 'left: 15px;' : 'right: 15px;'}

  @media (max-width: 768px) {
    width: 35px;
    height: 35px;
    ${props => props.$left ? 'left: 10px;' : 'right: 10px;'}
  }

  @media (max-width: 480px) {
    width: 30px;
    height: 30px;
    ${props => props.$left ? 'left: 5px;' : 'right: 5px;'}
  }

  svg {
    width: 20px;
    height: 20px;
    stroke: #222;
    stroke-width: 2;

    @media (max-width: 768px) {
      width: 18px;
      height: 18px;
    }

    @media (max-width: 480px) {
      width: 16px;
      height: 16px;
    }
  }
`;

function fisherYatesShuffle(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export default function ProductCarousel({ products = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState("next");
  const [shuffledProducts, setShuffledProducts] = useState([]);

  useEffect(() => {
    if (products.length === 0) {
      setShuffledProducts([]);
      return;
    }

    const shuffled = fisherYatesShuffle(products);
    setShuffledProducts(shuffled);
    setCurrentIndex(Math.floor(Math.random() * shuffled.length));
  }, [products]);

  useEffect(() => {
    if (shuffledProducts.length === 0) return;

    const getRandomNextIndex = (currentIdx, total) => {
      if (total <= 1) return 0;
      let nextIdx;
      do {
        nextIdx = Math.floor(Math.random() * total);
      } while (nextIdx === currentIdx && total > 1);
      return nextIdx;
    };

    const interval = setInterval(() => {
      const nextIndex = getRandomNextIndex(currentIndex, shuffledProducts.length);
      setDirection(nextIndex > currentIndex ? "next" : "prev");
      setCurrentIndex(nextIndex);
    }, 4000);

    return () => clearInterval(interval);
  }, [shuffledProducts.length, currentIndex]);

  const goToPrevious = () => {
    const randomIndex = Math.floor(Math.random() * shuffledProducts.length);
    setDirection("prev");
    setCurrentIndex(randomIndex);
  };

  const goToNext = () => {
    const randomIndex = Math.floor(Math.random() * shuffledProducts.length);
    setDirection("next");
    setCurrentIndex(randomIndex);
  };

  if (!shuffledProducts || shuffledProducts.length === 0) {
    return null;
  }

  return (
    <CarouselContainer>
      <Center>
        <CarouselWrapper>
          {shuffledProducts.length > 1 && (
            <>
              <NavButton $left onClick={goToPrevious} aria-label="Previous product">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                </svg>
              </NavButton>
              <NavButton $right onClick={goToNext} aria-label="Next product">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </NavButton>
            </>
          )}

          {shuffledProducts.map((product, index) => (
            <Slide
              key={product._id || index}
              $active={index === currentIndex}
              $direction={direction}
            >
              {product._id ? (
                <ProductLink href={`/products/${product._id}`}>
                  {product.images?.[0] && (
                    <ImageContainer>
                      <Image
                        src={product.images[0]}
                        alt={product.title || "Product"}
                        fill
                        style={{ objectFit: 'contain' }}
                        sizes="(max-width: 768px) 140px, 180px"
                      />
                    </ImageContainer>
                  )}
                  <ProductTitle>{product.title}</ProductTitle>
                </ProductLink>
              ) : (
                <>
                  {product.images?.[0] && (
                    <ImageContainer>
                      <Image
                        src={product.images[0]}
                        alt={product.title || "Product"}
                        fill
                        style={{ objectFit: 'contain' }}
                        sizes="(max-width: 768px) 140px, 180px"
                      />
                    </ImageContainer>
                  )}
                  <ProductTitle>{product.title}</ProductTitle>
                </>
              )}
            </Slide>
          ))}
        </CarouselWrapper>
      </Center>
    </CarouselContainer>
  );
}

