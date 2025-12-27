"use client";

import { useState, useEffect } from "react";
import { useAuth } from "../../components/AuthContext";
import Header from "../../components/Header";
import styled from "styled-components";
import Center from "../../components/Centre";
import Link from "next/link";

const Container = styled.div`
  min-height: calc(100vh - 80px);
  padding: 40px 0;
`;

const OrdersContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 30px;
  color: #222;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 60px 20px;
  background: #f9f9f9;
  border-radius: 12px;
  margin-top: 30px;
`;

const EmptyTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #666;
`;

const EmptyText = styled.p`
  font-size: 16px;
  color: #999;
  margin-bottom: 30px;
`;

const OrdersList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const OrderCard = styled.div`
  background: white;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
  }
`;

const OrderHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f0f0f0;
`;

const OrderInfo = styled.div`
  flex: 1;
`;

const OrderId = styled.div`
  font-size: 14px;
  color: #999;
  margin-bottom: 8px;
`;

const OrderDate = styled.div`
  font-size: 16px;
  font-weight: 600;
  color: #222;
  margin-bottom: 4px;
`;

const OrderStatus = styled.div`
  display: inline-block;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  background-color: ${props => props.$paid ? '#d4edda' : '#f8d7da'};
  color: ${props => props.$paid ? '#155724' : '#721c24'};
`;

const OrderItems = styled.div`
  margin-top: 20px;
`;

const ItemsTitle = styled.h3`
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 16px;
  color: #222;
`;

const ItemList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Item = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  background: #f9f9f9;
  border-radius: 8px;
`;

const ItemName = styled.div`
  font-size: 16px;
  color: #222;
  font-weight: 500;
`;

const ItemDetails = styled.div`
  font-size: 14px;
  color: #666;
  display: flex;
  gap: 16px;
  align-items: center;
`;

const OrderTotal = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 2px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const TotalLabel = styled.div`
  font-size: 18px;
  font-weight: 600;
  color: #222;
`;

const TotalAmount = styled.div`
  font-size: 24px;
  font-weight: 700;
  color: #222;
`;

const ShippingAddress = styled.div`
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #f0f0f0;
`;

const AddressTitle = styled.h4`
  font-size: 14px;
  font-weight: 600;
  color: #666;
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const AddressText = styled.div`
  font-size: 14px;
  color: #444;
  line-height: 1.6;
`;

const LoadingState = styled.div`
  text-align: center;
  padding: 60px 20px;
  font-size: 18px;
  color: #666;
`;

export default function OrdersPage() {
  const { user, loading: authLoading } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && user?.email) {
      fetchOrders();
    } else if (!authLoading && !user) {
      setLoading(false);
    }
  }, [user, authLoading]);

  async function fetchOrders() {
    if (!user?.email) return;
    
    try {
      setLoading(true);
      const response = await fetch(`/api/orders?email=${encodeURIComponent(user.email)}`);
      const data = await response.json();
      
      if (response.ok) {
        setOrders(data);
      } else {
        console.error('Error fetching orders:', data.error);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  }

  function calculateOrderTotal(order) {
    if (!order.line_items || !Array.isArray(order.line_items)) return 0;
    return order.line_items.reduce((total, item) => {
      const price = (item.price_data?.unit_amount || 0) / 100;
      const quantity = item.quantity || 1;
      return total + (price * quantity);
    }, 0);
  }

  if (authLoading || loading) {
    return (
      <>
        <Header />
        <Container>
          <Center>
            <LoadingState>Loading...</LoadingState>
          </Center>
        </Container>
      </>
    );
  }

  if (!user) {
    return (
      <>
        <Header />
        <Container>
          <Center>
            <EmptyState>
              <EmptyTitle>Please log in</EmptyTitle>
              <EmptyText>You need to log in to view your orders</EmptyText>
              <Link href="/login">
                <button style={{
                  padding: '12px 24px',
                  backgroundColor: '#222',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease'
                }}>
                  Log In
                </button>
              </Link>
            </EmptyState>
          </Center>
        </Container>
      </>
    );
  }

  return (
    <>
      <Header />
      <Container>
        <Center>
          <OrdersContainer>
            <Title>My Orders</Title>
            
            {orders.length === 0 ? (
              <EmptyState>
                <EmptyTitle>You don't have any orders yet</EmptyTitle>
                <EmptyText>When you place an order, it will appear here</EmptyText>
                <Link href="/products">
                  <button style={{
                    padding: '12px 24px',
                    backgroundColor: '#222',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontSize: '16px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}>
                  Browse Products
                  </button>
                </Link>
              </EmptyState>
            ) : (
              <OrdersList>
                {orders.map((order) => {
                  const total = calculateOrderTotal(order);
                  const orderDate = new Date(order.createdAt).toLocaleString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  });

                  return (
                    <OrderCard key={order._id}>
                      <OrderHeader>
                        <OrderInfo>
                          <OrderId>Order #{order._id.toString().slice(-8)}</OrderId>
                          <OrderDate>{orderDate}</OrderDate>
                        </OrderInfo>
                        <OrderStatus $paid={order.paid}>
                          {order.paid ? 'Paid' : 'Unpaid'}
                        </OrderStatus>
                      </OrderHeader>

                      <OrderItems>
                        <ItemsTitle>Products:</ItemsTitle>
                        <ItemList>
                          {order.line_items && Array.isArray(order.line_items) && order.line_items.map((item, index) => {
                            const itemName = item.price_data?.product_data?.name || 'Product';
                            const itemPrice = (item.price_data?.unit_amount || 0) / 100;
                            const itemQuantity = item.quantity || 1;
                            
                            return (
                              <Item key={index}>
                                <ItemName>{itemName}</ItemName>
                                <ItemDetails>
                                  <span>Quantity: {itemQuantity}</span>
                                  <span>Price: ${itemPrice.toFixed(2)}</span>
                                  <span>Total: ${(itemPrice * itemQuantity).toFixed(2)}</span>
                                </ItemDetails>
                              </Item>
                            );
                          })}
                        </ItemList>
                      </OrderItems>

                      <OrderTotal>
                        <TotalLabel>Total Amount:</TotalLabel>
                        <TotalAmount>${total.toFixed(2)}</TotalAmount>
                      </OrderTotal>

                      {order.streetAddress && (
                        <ShippingAddress>
                          <AddressTitle>Shipping Address:</AddressTitle>
                          <AddressText>
                            {order.name}<br />
                            {order.streetAddress}<br />
                            {order.city}, {order.postalCode}<br />
                            {order.country}
                          </AddressText>
                        </ShippingAddress>
                      )}
                    </OrderCard>
                  );
                })}
              </OrdersList>
            )}
          </OrdersContainer>
        </Center>
      </Container>
    </>
  );
}

