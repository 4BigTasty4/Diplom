"use client";

import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import CartIcon from "./icons/CartIcon";
import { useContext } from "react";
import { CartContext } from "./CartContext";

const ProductWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 100%;
`;

const Box = styled.div`
  background-color: #fff;
  padding: 20px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(0, 0, 0, 0.05);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
    transition: left 0.5s ease;
  }

  &:hover::before {
    left: 100%;
  }

  @media (max-width: 768px) {
    padding: 16px;
  }

  @media (max-width: 480px) {
    padding: 12px;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    border-color: rgba(0, 0, 0, 0.1);
  }
`;

const ProductLink = styled(Link)`
  text-decoration: none;
  color: inherit;
`;

const ImageWrapper = styled.div`
  width: 100%;
  height: 180px;
  background: transparent;
  border-radius: 10px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: all 0.3s ease;
  padding: 20px;

  ${Box}:hover & {
    background: transparent;
  }

  @media (max-width: 768px) {
    height: 150px;
    padding: 16px;
  }

  @media (max-width: 480px) {
    height: 120px;
    padding: 12px;
  }

  img,
  span {
    max-width: 70% !important;
    max-height: 70% !important;
    object-fit: contain !important;
    transition: transform 0.3s ease;
  }

  ${Box}:hover & img,
  ${Box}:hover & span {
    transform: scale(1.05);
  }
`;

const Title = styled.div`
  font-size: 16px;
  font-weight: 500;
  color: #111;
  margin-top: 12px;
  line-height: 1.4;
  min-height: 44px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 768px) {
    font-size: 14px;
    margin-top: 10px;
    min-height: 40px;
  }

  @media (max-width: 480px) {
    font-size: 13px;
    margin-top: 8px;
    min-height: 36px;
  }
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    gap: 8px;
    flex-direction: column;
    align-items: stretch;
  }
`;

const Price = styled.div`
  font-size: 26px;
  font-weight: 700;
  color: #111;
  background: linear-gradient(135deg, #111 0%, #333 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media (max-width: 768px) {
    font-size: 22px;
  }

  @media (max-width: 480px) {
    font-size: 20px;
  }
`;

const AddToCartButton = styled.button`
  background: linear-gradient(135deg, #222 0%, #333 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 12px 18px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex-shrink: 0;
  font-size: 14px;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.2);
    transform: translate(-50%, -50%);
    transition: width 0.6s ease, height 0.6s ease;
  }

  @media (max-width: 768px) {
    padding: 10px 14px;
    font-size: 12px;
    gap: 6px;
  }

  @media (max-width: 480px) {
    padding: 8px 12px;
    font-size: 11px;
    gap: 4px;
  }

  svg {
    width: 16px;
    height: 16px;
    fill: currentColor;
    transition: transform 0.3s ease;

    @media (max-width: 768px) {
      width: 14px;
      height: 14px;
    }

    @media (max-width: 480px) {
      width: 12px;
      height: 12px;
    }
  }

  &:hover {
    background: linear-gradient(135deg, #333 0%, #444 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);

    &::before {
      width: 300px;
      height: 300px;
    }

    svg {
      transform: scale(1.1);
    }
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
`;

export default function ProductBox({ _id, title, description, price, images }) {
  const productId = _id?.toString() || "";
  const { addProduct } = useContext(CartContext);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (productId) {
      addProduct(productId);
    }
  };

  return (
    <ProductWrapper>
      {productId ? (
        <ProductLink href={`/products/${productId}`}>
          <Box>
            {images?.[0] && (
              <ImageWrapper>
                <Image 
                  src={images[0]} 
                  alt={title || ""} 
                  fill
                  style={{ objectFit: 'contain', maxWidth: '70%', maxHeight: '70%', margin: 'auto' }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </ImageWrapper>
            )}
          </Box>
        </ProductLink>
      ) : (
        <Box>
          {images?.[0] && (
            <ImageWrapper>
              <Image 
                src={images[0]} 
                alt={title || ""} 
                fill
                style={{ objectFit: 'contain' }}
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </ImageWrapper>
          )}
        </Box>
      )}
      <Title>{title}</Title>
      <PriceRow>
        {price && <Price>${price}</Price>}
        <AddToCartButton onClick={handleAddToCart}>
          <CartIcon width={16} height={16} />
          Add to cart
        </AddToCartButton>
      </PriceRow>
    </ProductWrapper>
  );
}
