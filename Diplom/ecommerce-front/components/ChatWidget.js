"use client";

import { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { useAuth } from "./AuthContext";

const ChatContainer = styled.div`
  position: fixed;
  bottom: 30px;
  right: 30px;
  z-index: 1000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;

  @media (max-width: 768px) {
    bottom: 20px;
    right: 20px;
  }
`;

const ChatButton = styled.button`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #222 0%, #333 100%);
  border: 1px solid rgba(255, 255, 255, 0.1);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  animation: ${props => props.$hasUnread ? 'pulse 2s infinite' : 'none'};
  position: relative;

  @keyframes pulse {
    0%, 100% {
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
    }
    50% {
      box-shadow: 0 4px 30px rgba(0, 0, 0, 0.5);
    }
  }

  &:hover {
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
    background: linear-gradient(135deg, #2a2a2a 0%, #3a3a3a 100%);
  }

  &:active {
    transform: translateY(0) scale(0.98);
  }

  @media (max-width: 768px) {
    width: 56px;
    height: 56px;
  }

  svg {
    width: 28px;
    height: 28px;
    stroke: white;
    fill: none;

    @media (max-width: 768px) {
      width: 24px;
      height: 24px;
    }
  }
`;

const ChatWindow = styled.div`
  width: 380px;
  height: 500px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12);
  border: 1px solid rgba(0, 0, 0, 0.05);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1);

  @keyframes slideUp {
    from {
      transform: translateY(20px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @media (max-width: 768px) {
    width: calc(100vw - 40px);
    height: calc(100vh - 100px);
    max-height: 500px;
  }
`;

const ChatHeader = styled.div`
  background: linear-gradient(135deg, #222 0%, #2a2a2a 100%);
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
`;

const ChatTitle = styled.div`
  font-size: 18px;
  font-weight: 600;
`;

const ChatStatus = styled.div`
  font-size: 12px;
  opacity: 0.9;
`;

const CloseButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  color: white;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: rotate(90deg);
    border-color: rgba(255, 255, 255, 0.2);
  }

  svg {
    width: 18px;
    height: 18px;
  }
`;

const MessagesContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fff;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  &::-webkit-scrollbar-thumb {
    background: #b0b0b0;
    border-radius: 3px;
    border: 1px solid #f1f1f1;
  }
`;

const MessageBubble = styled.div`
  max-width: 75%;
  padding: 10px 14px;
  border-radius: 12px;
  word-wrap: break-word;
  transition: all 0.3s ease;
  ${props => props.$isUser 
    ? `
      background: linear-gradient(135deg, #222 0%, #333 100%);
      color: white;
      align-self: flex-end;
      border-bottom-right-radius: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
    `
    : `
      background: #f8f8f8;
      color: #111;
      align-self: flex-start;
      border-bottom-left-radius: 4px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
      border: 1px solid rgba(0, 0, 0, 0.05);
    `
  }
`;

const MessageTime = styled.div`
  font-size: 10px;
  opacity: 0.7;
  margin-top: 4px;
`;

const InputContainer = styled.div`
  padding: 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
  background: white;
  display: flex;
  gap: 8px;
`;

const MessageInput = styled.input`
  flex: 1;
  padding: 10px 14px;
  border: 2px solid rgba(0, 0, 0, 0.1);
  border-radius: 20px;
  font-size: 14px;
  outline: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: #f8f8f8;

  &:focus {
    border-color: #222;
    background: white;
    box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.1);
  }
`;

const SendButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, #222 0%, #333 100%);
  border: 1px solid rgba(0, 0, 0, 0.1);
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

  &:hover:not(:disabled) {
    background: linear-gradient(135deg, #2a2a2a 0%, #3a3a3a 100%);
    transform: translateY(-2px) scale(1.05);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  &:active:not(:disabled) {
    transform: translateY(0) scale(0.98);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  svg {
    width: 20px;
    height: 20px;
  }
`;

const LoadingIndicator = styled.div`
  text-align: center;
  padding: 20px;
  color: #6b7280;
  font-size: 14px;
`;

export default function ChatWidget() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [chat, setChat] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const pollingIntervalRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen && user?.email) {
      loadChat();
      startPolling();
    } else {
      stopPolling();
    }

    return () => {
      stopPolling();
    };
  }, [isOpen, user?.email]);

  useEffect(() => {
    if (chat) {
      scrollToBottom();
    }
  }, [chat]);

  const loadChat = async () => {
    if (!user?.email) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/chat?userEmail=${encodeURIComponent(user.email)}`);
      if (response.ok) {
        const data = await response.json();
        setChat(data);
      }
    } catch (error) {
      console.error('Error loading chat:', error);
    } finally {
      setLoading(false);
    }
  };

  const startPolling = () => {
    stopPolling();
    pollingIntervalRef.current = setInterval(() => {
      if (isOpen && user?.email) {
        loadChat();
      }
    }, 2000);
  };

  const stopPolling = () => {
    if (pollingIntervalRef.current) {
      clearInterval(pollingIntervalRef.current);
      pollingIntervalRef.current = null;
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!message.trim() || sending || !user?.email) return;

    setSending(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userEmail: user.email,
          userName: user.email.split('@')[0],
          message: message.trim(),
        }),
      });

      if (response.ok) {
        setMessage('');
        await loadChat();
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const unreadCount = chat?.messages?.filter(
    m => m.sender === 'admin' && !m.read
  ).length || 0;

  if (!user) {
    return null;
  }

  return (
    <ChatContainer>
      {isOpen ? (
        <ChatWindow>
          <ChatHeader>
            <div>
              <ChatTitle>Support Chat</ChatTitle>
              <ChatStatus>Online</ChatStatus>
            </div>
            <CloseButton onClick={() => setIsOpen(false)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </CloseButton>
          </ChatHeader>
          <MessagesContainer>
            {loading && !chat ? (
              <LoadingIndicator>Loading...</LoadingIndicator>
            ) : chat?.messages?.length > 0 ? (
              <>
                {chat.messages.map((msg, index) => (
                  <MessageBubble key={index} $isUser={msg.sender === 'user'}>
                    <div>{msg.message}</div>
                    <MessageTime>
                      {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </MessageTime>
                  </MessageBubble>
                ))}
                <div ref={messagesEndRef} />
              </>
            ) : (
              <LoadingIndicator>Start a conversation with our support team...</LoadingIndicator>
            )}
          </MessagesContainer>
          <InputContainer>
            <MessageInput
              type="text"
              placeholder="Type your message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  handleSend(e);
                }
              }}
              disabled={sending}
            />
            <SendButton onClick={handleSend} disabled={sending || !message.trim()}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </SendButton>
          </InputContainer>
        </ChatWindow>
      ) : (
        <ChatButton 
          onClick={() => setIsOpen(true)} 
          aria-label="Open chat"
          $hasUnread={unreadCount > 0}
        >
          {unreadCount > 0 && (
            <div style={{
              position: 'absolute',
              top: '-4px',
              right: '-4px',
              background: '#222',
              color: 'white',
              borderRadius: '50%',
              width: '22px',
              height: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '11px',
              fontWeight: 'bold',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
              border: '2px solid white'
            }}>
              {unreadCount > 9 ? '9+' : unreadCount}
            </div>
          )}
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            <path d="M8 10h.01M12 10h.01M16 10h.01" />
          </svg>
        </ChatButton>
      )}
    </ChatContainer>
  );
}

