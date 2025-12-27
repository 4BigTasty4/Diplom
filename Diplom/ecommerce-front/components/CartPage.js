"use client";

import { useContext, useEffect, useState, useRef } from "react";
import styled from "styled-components";
import Image from "next/image";
import Link from "next/link";
import Center from "./Centre";
import { CartContext } from "./CartContext";
import Button from "./Button";
import Input from "./Input";

const Bg = styled.div`
  background-color: #fff;
  color: #111;
  padding: 40px 0;
  min-height: calc(100vh - 200px);

  @media (max-width: 768px) {
    padding: 30px 0;
  }

  @media (max-width: 480px) {
    padding: 20px 0;
  }
`;

const Title = styled.h1`
  margin: 0 0 30px;
  font-weight: 600;
  font-size: 32px;
  color: #111;

  @media (max-width: 768px) {
    font-size: 28px;
    margin: 0 0 20px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
    margin: 0 0 15px;
  }
`;

const CartContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr 1fr;
  gap: 40px;
  align-items: start;

  @media (max-width: 1200px) {
    grid-template-columns: 1fr 1.5fr 1fr;
    gap: 30px;
  }

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    gap: 40px;
  }
`;

const Box = styled.div`
  background-color: #fff;
  border-radius: 10px;
  padding: 30px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  height: fit-content;
  position: sticky;
  top: 100px;

  @media (max-width: 968px) {
    position: static;
  }
`;

const OrderDetail = styled(Box)`
  border-radius: 10px 0 0 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;

  @media (max-width: 968px) {
    border-radius: 10px;
    min-height: auto;
  }
`;

const OrderDetailTitle = styled.h2`
  margin: 0 0 30px;
  font-size: 24px;
  font-weight: 700;
  color: #111;
  text-align: center;

  @media (max-width: 480px) {
    font-size: 20px;
    margin: 0 0 20px;
  }
`;

const OrderSummary = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const SummaryRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  color: #333;
  padding-bottom: 12px;
  border-bottom: 1px solid #f0f0f0;

  &:last-of-type {
    border-bottom: none;
  }

  @media (max-width: 480px) {
    font-size: 14px;
  }
`;

const SummaryLabel = styled.span`
  font-weight: 500;
  color: #666;
`;

const SummaryValue = styled.span`
  font-weight: 600;
  color: #111;
`;

const SummaryTotal = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
  padding-top: 20px;
  border-top: 2px solid #ddd;
  font-size: 20px;
  font-weight: 700;
  color: #111;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const OrderItems = styled.div`
  width: 100%;
  margin-top: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const OrderItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #333;
  padding: 8px 0;
  border-bottom: 1px solid #f5f5f5;

  &:last-child {
    border-bottom: none;
  }
`;

const ItemName = styled.span`
  flex: 1;
  color: #666;
`;

const ItemQuantity = styled.span`
  color: #999;
  margin: 0 8px;
`;

const ItemTotal = styled.span`
  font-weight: 600;
  color: #111;
`;

const ProductsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  min-width: 0;
`;

const CartItem = styled.div`
  display: flex;
  gap: 20px;
  padding: 20px;
  background-color: #f9f9f9;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  width: 100%;
  min-width: 0;
  box-sizing: border-box;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 15px;
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 120px;
  height: 120px;
  flex-shrink: 0;
  background-color: #fff;
  border-radius: 8px;
  overflow: hidden;

  @media (max-width: 768px) {
    width: 100%;
    height: 200px;
  }
`;

const ItemInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const ItemTitle = styled.h3`
  margin: 0;
  font-size: 18px;
  font-weight: 600;
  color: #111;

  @media (max-width: 480px) {
    font-size: 16px;
  }
`;

const ItemPrice = styled.div`
  font-size: 20px;
  font-weight: 700;
  color: #111;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
`;

const QuantityButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid #ddd;
  background-color: #fff;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 600;
  color: #111;
  transition: all 0.2s ease;

  &:hover {
    background-color: #f0f0f0;
    border-color: #aaa;
  }

  &:active {
    transform: scale(0.95);
  }
`;

const QuantityDisplay = styled.span`
  font-size: 16px;
  font-weight: 600;
  min-width: 30px;
  text-align: center;
  color: #111;
`;

const RemoveButton = styled.button`
  background-color: transparent;
  border: 1px solid #e0e0e0;
  color: #666;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.2s ease;
  margin-top: 10px;
  align-self: flex-start;

  &:hover {
    background-color: #fee;
    border-color: #faa;
    color: #c00;
  }
`;

const OrderForm = styled(Box)`
  border-radius: 0 10px 10px 0;

  @media (max-width: 968px) {
    border-radius: 10px;
  }
`;

const FormTitle = styled.h2`
  margin: 0 0 20px;
  font-size: 28px;
  font-weight: 700;
  color: #111;
  text-align: center;

  @media (max-width: 480px) {
    font-size: 24px;
    margin: 0 0 15px;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  min-width: 0;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  width: 100%;
  min-width: 0;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const CityHolder = styled.div`
  display: flex;
  gap: 5px;
`;

const PaymentButton = styled(Button)`
  width: 100%;
  margin-top: 10px;
`;

const EmptyCart = styled.div`
  text-align: center;
  padding: 60px 20px;
  color: #666;
`;

const EmptyCartTitle = styled.h2`
  font-size: 28px;
  margin: 0 0 15px;
  color: #333;
`;

const EmptyCartText = styled.p`
  font-size: 16px;
  margin: 0 0 30px;
  color: #666;
`;

export default function CartPage() {
  const { cartProducts, addProduct, removeProduct, clearCart } = useContext(CartContext);
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [country, setCountry] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);
  const prevCartProductsRef = useRef(null);
  const successProcessedRef = useRef(false);

  useEffect(() => {
    const currentCartProductsKey = JSON.stringify(cartProducts);
    
    if (prevCartProductsRef.current !== null && prevCartProductsRef.current === currentCartProductsKey) {
      return;
    }
    
    prevCartProductsRef.current = currentCartProductsKey;

    if (cartProducts.length > 0) {
      fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ids: cartProducts })
      })
        .then(response => response.json())
        .then(data => {
          if (Array.isArray(data)) {
            setProducts(data);
          } else {
            console.error('Invalid response format:', data);
            setProducts([]);
          }
        })
        .catch(error => {
          console.error('Error fetching cart products:', error);
          setProducts([]);
        });
    } else {
      setProducts(prev => prev.length > 0 ? [] : prev);
    }
  }, [cartProducts]);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    if (successProcessedRef.current) {
      return;
    }
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('success') === '1') {
      successProcessedRef.current = true;
      setIsSuccess(true);
      clearCart();
    }
  }, [clearCart]);

  function moreOfThisProduct(id) {
    addProduct(id);
  }

  function lessOfThisProduct(id) {
    removeProduct(id);
  }

  async function checkEmail(emailValue) {
    if (!emailValue) {
      setEmailError('');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailValue)) {
      setEmailError('Неверный формат email');
      return;
    }

    setIsCheckingEmail(true);
    setEmailError('');

    try {
      const response = await fetch('/api/auth/check-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: emailValue }),
      });
      const data = await response.json();

      if (!response.ok || !data.exists) {
        setEmailError('Email не найден в системе. Пожалуйста, зарегистрируйтесь.');
      } else {
        setEmailError('');
      }
    } catch (error) {
      console.error('Error checking email:', error);
    } finally {
      setIsCheckingEmail(false);
    }
  }

  async function goToPayment() {
    if (!name || !email || !city || !postalCode || !streetAddress || !country) {
      alert('Пожалуйста, заполните все поля');
      return;
    }

    if (emailError) {
      alert('Пожалуйста, исправьте ошибку с email');
      return;
    }

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          city,
          postalCode,
          streetAddress,
          country,
          cartProducts,
        })
      });
      const data = await response.json();
      
      if (response.ok && data.url) {
        window.location = data.url;
      } else {
        alert(data.error || 'Ошибка при создании заказа');
      }
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Произошла ошибка при обработке заказа. Попробуйте еще раз.');
    }
  }

  let total = 0;
  for (const productId of cartProducts) {
    const product = products.find(p => {
      return String(p._id) === String(productId);
    });
    const price = product?.price || 0;
    total += price;
  }

  const subtotal = total;
  const shipping = subtotal > 0 ? 10 : 0;
  const finalTotal = subtotal + shipping;

  if (isSuccess) {
    return (
      <Bg>
        <Center>
          <Box>
            <h1>Thanks for your order!</h1>
            <p>We will email you when your order will be sent.</p>
            <div style={{ marginTop: '30px', textAlign: 'center' }}>
              <Link href="/">
                <Button $primary size="l">
                  Browse Products
                </Button>
              </Link>
            </div>
          </Box>
        </Center>
      </Bg>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <Bg>
        <Center>
          <Title>Shopping Cart</Title>
          <EmptyCart>
            <EmptyCartTitle>Your cart is empty</EmptyCartTitle>
            <EmptyCartText>Add some products to your cart to get started.</EmptyCartText>
            <Link href="/">
              <Button $primary size="l">
                Continue Shopping
              </Button>
            </Link>
          </EmptyCart>
        </Center>
      </Bg>
    );
  }

  return (
    <Bg>
        <Center>
          <Title>Shopping Cart ({cartProducts.length} {cartProducts.length === 1 ? 'item' : 'items'})</Title>
          <CartContainer>
            <OrderDetail>
              <OrderDetailTitle>Order detail</OrderDetailTitle>
              <OrderSummary>
                <SummaryRow>
                  <SummaryLabel>Subtotal</SummaryLabel>
                  <SummaryValue>${subtotal.toFixed(2)}</SummaryValue>
                </SummaryRow>
                <SummaryRow>
                  <SummaryLabel>Shipping</SummaryLabel>
                  <SummaryValue>${shipping.toFixed(2)}</SummaryValue>
                </SummaryRow>
                <SummaryTotal>
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </SummaryTotal>
              </OrderSummary>
              <OrderItems>
                {products.map(product => {
                  const quantity = cartProducts.filter(id => String(id) === String(product._id)).length;
                  return (
                    <OrderItem key={product._id}>
                      <ItemName>{product.title}</ItemName>
                      <ItemQuantity>x{quantity}</ItemQuantity>
                      <ItemTotal>${(quantity * product.price).toFixed(2)}</ItemTotal>
                    </OrderItem>
                  );
                })}
              </OrderItems>
            </OrderDetail>
            <ProductsList>
              {products.map((product) => {
                const quantity = cartProducts.filter(id => String(id) === String(product._id)).length;
                return (
                  <CartItem key={product._id}>
                    <ImageWrapper>
                      {product.images?.[0] && (
                        <Image
                          src={product.images[0]}
                          alt={product.title || "Product"}
                          fill
                          style={{ objectFit: 'contain' }}
                          sizes="120px"
                        />
                      )}
                    </ImageWrapper>
                    <ItemInfo>
                      <ItemTitle>{product.title}</ItemTitle>
                      <ItemPrice>${product.price}</ItemPrice>
                      <QuantityControls>
                        <QuantityButton onClick={() => lessOfThisProduct(product._id)}>
                          −
                        </QuantityButton>
                        <QuantityDisplay>{quantity}</QuantityDisplay>
                        <QuantityButton onClick={() => moreOfThisProduct(product._id)}>
                          +
                        </QuantityButton>
                      </QuantityControls>
                      <RemoveButton onClick={() => {
                        const productId = product._id;
                        const count = cartProducts.filter(id => id === productId).length;
                        for (let i = 0; i < count; i++) {
                          removeProduct(productId);
                        }
                      }}>
                        Remove
                      </RemoveButton>
                    </ItemInfo>
                  </CartItem>
                );
              })}
            </ProductsList>
            <OrderForm>
              <FormTitle>Order information</FormTitle>
              <FormGroup>
                <Input
                  type="text"
                  placeholder="Name"
                  value={name}
                  name="name"
                  onChange={ev => setName(ev.target.value)}
                />
              </FormGroup>
              <FormGroup>
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  name="email"
                  onChange={ev => {
                    setEmail(ev.target.value);
                    clearTimeout(window.emailCheckTimeout);
                    window.emailCheckTimeout = setTimeout(() => {
                      checkEmail(ev.target.value);
                    }, 500);
                  }}
                  onBlur={() => checkEmail(email)}
                />
                {isCheckingEmail && (
                  <div style={{ fontSize: '12px', color: '#666', marginTop: '4px' }}>
                    Проверка email...
                  </div>
                )}
                {emailError && (
                  <div style={{ fontSize: '12px', color: '#d32f2f', marginTop: '4px' }}>
                    {emailError}
                  </div>
                )}
              </FormGroup>
              <CityHolder>
                <Input
                  type="text"
                  placeholder="City"
                  value={city}
                  name="city"
                  onChange={ev => setCity(ev.target.value)}
                />
                <Input
                  type="text"
                  placeholder="Postal Code"
                  value={postalCode}
                  name="postalCode"
                  onChange={ev => setPostalCode(ev.target.value)}
                />
              </CityHolder>
              <FormGroup>
                <Input
                  type="text"
                  placeholder="Street Address"
                  value={streetAddress}
                  name="streetAddress"
                  onChange={ev => setStreetAddress(ev.target.value)}
                />
              </FormGroup>
              <FormGroup>
                <Input
                  type="text"
                  placeholder="Country"
                  value={country}
                  name="country"
                  onChange={ev => setCountry(ev.target.value)}
                />
              </FormGroup>
              <PaymentButton $primary size="l" onClick={goToPayment}>
                Continue to payment
              </PaymentButton>
            </OrderForm>
          </CartContainer>
        </Center>
      </Bg>
  );
}
