"use client";

import styled from "styled-components";
import Image from "next/image";
import Center from "./Centre";
import Button from "./Button";
import CartIcon from "./icons/CartIcon";
import { useContext } from "react";
import { CartContext } from "./CartContext";

const Bg = styled.div`
  background: linear-gradient(180deg, #ffffff 0%, #fafafa 100%);
  color: #111;
  padding: 40px 0 60px 0;
  min-height: calc(100vh - 200px);

  @media (max-width: 768px) {
    padding: 30px 0 40px 0;
  }

  @media (max-width: 480px) {
    padding: 20px 0 30px 0;
  }
`;

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: flex-start;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 35px;
  }

  @media (max-width: 480px) {
    gap: 25px;
  }
`;

const LeftColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Title = styled.h1`
  margin: 0;
  font-weight: 700;
  font-size: 32px;
  color: #111;
  line-height: 1.3;
  letter-spacing: -0.5px;

  @media (max-width: 768px) {
    font-size: 26px;
  }

  @media (max-width: 480px) {
    font-size: 22px;
  }
`;

const PriceRow = styled.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 10px 0 4px;
`;

const Price = styled.span`
  font-size: 24px;
  font-weight: 700;
  color: #111;

  @media (max-width: 768px) {
    font-size: 20px;
  }
`;

const PriceNote = styled.span`
  font-size: 13px;
  color: #777;
`;

const SpecsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
`;

const SpecRow = styled.div`
  display: flex;
  gap: 10px;
  font-size: 13px;
  line-height: 1.7;
  padding: 6px 0;
  border-bottom: 1px solid #f0f0f0;

  &:last-child {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    font-size: 12px;
    gap: 8px;
  }
`;

const SpecLabel = styled.span`
  font-weight: 600;
  color: #222;
  min-width: 130px;
  letter-spacing: 0.2px;
`;

const SpecValue = styled.span`
  color: #666;
  flex: 1;
  font-weight: 400;
`;

const ButtonsWrapper = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 10px;
  flex-wrap: wrap;

  @media (max-width: 968px) {
    justify-content: flex-start;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
    
    button, a {
      width: 100%;
    }
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  max-width: 420px;
  aspect-ratio: 1;
  margin: 0 auto;
  background: transparent;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
    transform: translateY(-4px);
  }

  @media (max-width: 968px) {
    max-width: 360px;
    padding: 16px;
  }

  @media (max-width: 480px) {
    max-width: 100%;
    padding: 12px;
  }
`;

export default function ProductDetails({ product }) {
  const { addProduct } = useContext(CartContext);

  if (!product) {
    return null;
  }

  const productImage = product.images?.[0] || "https://eldaniz-next-ecommerce.s3.eu-north-1.amazonaws.com/1766071877667.jpg";
  const productId = product._id?.toString() || "";
  const properties = product.properties || {};
  const price = product.price;

  const handleAddToCart = () => {
    if (productId) {
      addProduct(productId);
    }
  };

  return (
    <Bg>
      <Center>
        <Wrapper>
          <LeftColumn>
            <Title>{product.title || "Product"}</Title>
            {typeof price === "number" && (
              <PriceRow>
                <Price>${price}</Price>
                <PriceNote>including taxes</PriceNote>
              </PriceRow>
            )}
            <SpecsContainer>
              {Object.keys(properties).length > 0 ? (
                Object.entries(properties).map(([key, value]) => (
                  <SpecRow key={key}>
                    <SpecLabel>{key}:</SpecLabel>
                    <SpecValue>{String(value)}</SpecValue>
                  </SpecRow>
                ))
              ) : (
                <SpecRow>
                  <SpecValue>{product.description || "No description available"}</SpecValue>
                </SpecRow>
              )}
            </SpecsContainer>
            <ButtonsWrapper>
              <Button $primary size="l" onClick={handleAddToCart}>
                <CartIcon width={16} height={16} style={{ marginRight: "6px" }} />
                Add to cart
              </Button>
            </ButtonsWrapper>
          </LeftColumn>
          <ImageContainer>
            <Image
              src={productImage}
              alt={product.title || "Product image"}
              fill
              style={{ objectFit: 'contain' }}
              sizes="(max-width: 968px) 100vw, 50vw"
            />
          </ImageContainer>
        </Wrapper>
      </Center>
    </Bg>
  );
}
