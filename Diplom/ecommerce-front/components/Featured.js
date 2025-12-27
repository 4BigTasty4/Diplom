 "use client";

import Center from "./Centre";
import styled from "styled-components";
import Button from "./Button";
import ButtonLink from "./ButtonLink";
import CartIcon from "./icons/CartIcon";
import { useContext } from "react";
import { CartContext } from "./CartContext";

const Bg = styled.div`
  background: linear-gradient(135deg, #222 0%, #2a2a2a 100%);
  color: #fff;
  padding: 60px 0;
  position: relative;
  overflow: hidden;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.03) 0%, transparent 50%);
    opacity: 0.5;
    pointer-events: none;
  }

  @media screen and (min-width: 768px) {
    padding: 80px 0;
  }
`;
const Title = styled.h1`
  margin: 0 0 16px 0;
  font-weight: 700;
  font-size: 2rem;
  line-height: 1.2;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #fff 0%, #e0e0e0 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;

  @media screen and (min-width: 768px) {
    font-size: 3.5rem;
    margin-bottom: 20px;
  }
`;
const Desc = styled.p`
  color: #ccc;
  font-size: 1rem;
  line-height: 1.6;
  margin: 0 0 32px 0;
  max-width: 600px;

  @media screen and (min-width: 768px) {
    font-size: 1.1rem;
    margin-bottom: 40px;
  }
`;
const ColumnsWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: center;
  position: relative;
  z-index: 1;

  img {
    max-width: 100%;
    max-height: 250px;
    display: block;
    margin: 0 auto;
    border-radius: 12px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }

  &:hover img {
    transform: scale(1.02);
    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4);
  }

  div:nth-child(1) {
    order: 2;
  }

  @media screen and (min-width: 768px) {
    grid-template-columns: 1.1fr 0.9fr;
    gap: 60px;

    div:nth-child(1) {
      order: 0;
    }

    img {
      max-height: 400px;
    }
  }
`;
const Column = styled.div`
  display: flex;
  align-items: center;
`;
const ButtonsWrapper = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 32px;
  flex-wrap: wrap;

  @media screen and (min-width: 768px) {
    gap: 16px;
    margin-top: 40px;
  }
`;

export default function Featured({ product }) {
  const { addProduct } = useContext(CartContext);

  if (!product) return null;

  const productId = product._id?.toString() || "";

  const handleAddFeaturedToCart = () => {
    if (productId) {
      addProduct(productId);
    }
  };

  return (
    <Bg>
      <Center>
        <ColumnsWrapper>
          <Column>
            <div>
              <Title>{product.title}</Title>
              <Desc>{product.description}</Desc>
              <ButtonsWrapper>
                {productId && (
                  <ButtonLink
                    href={`/products/${productId}`}
                    $outline
                    $white
                  >
                    Read more
                  </ButtonLink>
                )}
                <Button $white onClick={handleAddFeaturedToCart}>
                  <CartIcon />
                  Add to cart
                </Button>
              </ButtonsWrapper>
            </div>
          </Column>
          <Column>
            <img
              src={
                product.images?.[0] ||
                "https://dawid-next-ecommerce.s3.amazonaws.com/1679151719649.png"
              }
              alt={product.title || "Featured product"}
            />
          </Column>
        </ColumnsWrapper>
      </Center>
    </Bg>
  );
}

