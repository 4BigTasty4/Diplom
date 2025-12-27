"use client";

import { useState } from "react";
import styled from "styled-components";
import { useAuth } from "./AuthContext";
import Center from "./Centre";

const FormContainer = styled.div`
  background: linear-gradient(180deg, #f8f8f8 0%, #ffffff 100%);
  padding: 60px 0;
  margin: 40px 0;

  @media (max-width: 768px) {
    padding: 40px 0;
    margin: 30px 0;
  }
`;

const FormWrapper = styled.div`
  max-width: 600px;
  margin: 0 auto;
  background: white;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);

  @media (max-width: 768px) {
    padding: 30px 20px;
  }
`;

const Title = styled.h2`
  font-size: 32px;
  font-weight: 700;
  color: #111;
  text-align: center;
  margin: 0 0 30px;
  letter-spacing: -0.5px;

  @media (max-width: 768px) {
    font-size: 26px;
    margin-bottom: 20px;
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  transition: all 0.3s ease;
  background: #fff;

  &:focus {
    outline: none;
    border-color: #222;
    box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px 14px;
    font-size: 14px;
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 16px;
  min-height: 150px;
  resize: vertical;
  font-family: inherit;
  transition: all 0.3s ease;
  background: #fff;

  &:focus {
    outline: none;
    border-color: #222;
    box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.1);
  }

  @media (max-width: 768px) {
    padding: 12px 14px;
    font-size: 14px;
    min-height: 120px;
  }
`;

const Button = styled.button`
  background: linear-gradient(135deg, #222 0%, #333 100%);
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 16px 24px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);

  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #333 0%, #444 100%);
    transform: translateY(-2px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  }

  &:active:not(:disabled) {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    padding: 14px 20px;
    font-size: 14px;
  }
`;

const Message = styled.div`
  padding: 12px 16px;
  border-radius: 8px;
  text-align: center;
  font-size: 14px;
  font-weight: 500;
  margin-top: 10px;
  ${props => props.$success 
    ? 'background: #d1fae5; color: #065f46; border: 1px solid #10b981;' 
    : 'background: #fee2e2; color: #991b1b; border: 1px solid #ef4444;'
  }
`;

export default function ContactForm() {
  const { user } = useAuth();
  const [userName, setUserName] = useState(user?.email?.split('@')[0] || '');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!message.trim()) {
      setStatusMessage({ type: 'error', text: 'Please enter your message' });
      return;
    }

    setLoading(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: user?.email || '',
          userName: userName || user?.email?.split('@')[0] || 'User',
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setMessage('');
        setStatusMessage({ type: 'success', text: 'Your message has been sent successfully! We will get back to you soon.' });
        setTimeout(() => setStatusMessage(null), 5000);
      } else {
        setStatusMessage({ type: 'error', text: 'Failed to send message. Please try again.' });
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setStatusMessage({ type: 'error', text: 'An error occurred. Please try again later.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormContainer>
      <Center>
        <FormWrapper>
          <Title>Contact Us</Title>
          <Form onSubmit={handleSubmit}>
            <Input
              type="text"
              placeholder="Your name (optional)"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
            />
            <Input
              type="email"
              placeholder="Your email"
              value={user?.email || ''}
              disabled
            />
            <TextArea
              placeholder="Write your message, wishes, or feedback here..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
            <Button type="submit" disabled={loading}>
              {loading ? 'Sending...' : 'Send Message'}
            </Button>
            {statusMessage && (
              <Message $success={statusMessage.type === 'success'}>
                {statusMessage.text}
              </Message>
            )}
          </Form>
        </FormWrapper>
      </Center>
    </FormContainer>
  );
}

