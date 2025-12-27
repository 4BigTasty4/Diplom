"use client";

import styled from "styled-components";
import ProductBox from "./ProductBox";
import Center from "./Centre";
import ProductsGrid from "./ProductsGrid";

const Section = styled.div`
  background: linear-gradient(180deg, #f5f5f5 0%, #ffffff 100%);
  padding: 60px 0;
  position: relative;

  @media (max-width: 768px) {
    padding: 40px 0;
  }

  @media (max-width: 480px) {
    padding: 30px 0;
  }
`;

const Title = styled.h2`
  font-size: 36px;
  font-weight: 600;
  margin: 0 0 40px;
  text-align: center;
  color: #111;
  letter-spacing: -0.02em;
  position: relative;
  display: inline-block;
  width: 100%;

  &::after {
    content: '';
    position: absolute;
    bottom: -12px;
    left: 50%;
    transform: translateX(-50%);
    width: 60px;
    height: 3px;
    background: linear-gradient(90deg, transparent, #222, transparent);
    border-radius: 2px;
  }

  @media (max-width: 768px) {
    font-size: 30px;
    margin: 0 0 30px;
  }

  @media (max-width: 480px) {
    font-size: 26px;
    margin: 0 0 20px;
  }
`;

export default function NewProducts({ products }) {
  return (
    <Section>
      <Center>
        <Title>New Products</Title>
        {products && products.length > 0 ? (
          <ProductsGrid products={products} />
        ) : (
          <p style={{ textAlign: 'center', color: '#666', marginTop: '20px' }}>
            No products available at the moment.
          </p>
        )}
      </Center>
    </Section>
  );
}
