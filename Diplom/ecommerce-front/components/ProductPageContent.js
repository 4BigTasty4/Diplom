"use client";

import styled from "styled-components";
import Center from "./Centre";
import WhiteBox from "./WhiteBox";
import ProductImages from "./ProductImages";
import Button from "./Button";
import CartIcon from "./icons/CartIcon";
import { useContext } from "react";
import { CartContext } from "./CartContext";

const ColWrapper = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  margin: 40px 0;

  @media screen and (min-width: 768px) {
    grid-template-columns: 0.8fr 1.2fr;
  }
`;

const PriceRow = styled.div`
  display: flex;
  gap: 20px;
  align-items: center;
  margin-top: 20px;
`;

const Price = styled.span`
  font-size: 1.4rem;
  font-weight: 600;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 600;
  margin: 0 0 15px;

  @media (max-width: 768px) {
    font-size: 26px;
  }
`;

const Description = styled.p`
  margin: 0;
  color: #555;
  line-height: 1.6;
`;

export default function ProductPageContent({ product }) {
  const { addProduct } = useContext(CartContext);

  if (!product) return null;

  return (
    <Center>
      <ColWrapper>
        <WhiteBox>
          <ProductImages images={product.images} />
        </WhiteBox>
        <div>
          <Title>{product.title}</Title>
          <Description>{product.description}</Description>
          <PriceRow>
            <div>
              <Price>${product.price}</Price>
            </div>
            <div>
              <Button $primary onClick={() => addProduct(product._id)}>
                <CartIcon width={16} height={16} style={{ marginRight: "6px" }} />
                Add to cart
              </Button>
            </div>
          </PriceRow>
        </div>
      </ColWrapper>
    </Center>
  );
}


