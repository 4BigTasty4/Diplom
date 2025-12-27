"use client";

import Link from "next/link";
import styled from "styled-components";
import Center from "./Centre";
import { useContext, useState } from "react";
import { CartContext } from "./CartContext";
import { useAuth } from "./AuthContext";
import BarsIcon from "./icons/Bars";

const StyledHeader = styled.header`
  background-color: #222;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.4);
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  transition: box-shadow 0.3s ease;
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
  }
`;
const Logo = styled(Link)`
  color: #fff;
  text-decoration: none;
  position: relative;
  z-index: 3;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.5px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: inline-block;
  
  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
`;
const Wrapper = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  gap: 30px;
  
  @media screen and (min-width: 768px) {
    padding: 18px 0;
  }
`;
const StyledNav = styled.nav`
  ${(props) =>
    props.$mobileNavActive
      ? `
    display: flex;
    flex-direction: column;
    opacity: 1;
    transform: translateX(0);
  `
      : `
    display: none;
    opacity: 0;
    transform: translateX(-20px);
  `}
  gap: 12px;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 80px 24px 24px;
  background-color: #222;
  z-index: 1100;
  overflow-y: auto;
  transition: opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  @media screen and (min-width: 768px) {
    display: flex;
    flex-direction: row;
    align-items: center;
    position: static;
    padding: 0;
    gap: 8px;
    opacity: 1;
    transform: translateX(0);
    flex: 1;
    justify-content: flex-end;
  }
`;
const NavLinksGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  @media screen and (min-width: 768px) {
    flex-direction: row;
    align-items: center;
    gap: 4px;
    ${props => props.$right ? 'margin-left: auto;' : 'margin-right: auto;'}
    margin-top: 0 !important;
  }
`;
const NavLink = styled(Link)`
  display: block;
  color: #ddd;
  text-decoration: none;
  padding: 10px 14px;
  font-size: 15px;
  font-weight: 400;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  border-radius: 8px;
  position: relative;
  transform: translateY(0);
  
  &::before {
    content: '';
    position: absolute;
    bottom: 0;
    left: 50%;
    width: 0;
    height: 2px;
    background-color: #fff;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    transform: translateX(-50%);
    border-radius: 2px;
  }
  
  &:hover {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.08);
    transform: translateY(-1px);
    
    &::before {
      width: calc(100% - 28px);
    }
  }
  
  &:active {
    transform: translateY(0);
  }
  
  @media screen and (min-width: 768px) {
    padding: 8px 16px;
    
    &::before {
      bottom: 4px;
    }
  }
`;
const NavButton = styled.button`
  background-color: transparent;
  width: 36px;
  height: 36px;
  border: 0;
  color: white;
  cursor: pointer;
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
    transform: scale(1.05);
  }
  
  &:active {
    transform: scale(0.95);
  }
  
  @media screen and (min-width: 768px) {
    display: none;
  }
`;

const UserSection = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding-left: 20px;
  border-left: 1px solid rgba(255, 255, 255, 0.1);
  animation: fadeIn 0.4s ease-out;
  margin-top: 8px;
  
  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @media screen and (min-width: 768px) {
    margin-top: 0;
    padding-left: 16px;
    margin-left: 8px;
    gap: 12px;
  }
  
  @media screen and (max-width: 767px) {
    flex-direction: column;
    align-items: flex-start;
    border-left: none;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding-left: 0;
    padding-top: 16px;
    margin-top: 12px;
    width: 100%;
  }
`;

const UserEmail = styled.div`
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
  
  &:hover {
    background-color: rgba(255, 255, 255, 0.12);
    border-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  
  &::before {
    content: "👤";
    font-size: 16px;
    transition: transform 0.3s ease;
  }
  
  &:hover::before {
    transform: scale(1.1);
  }
  
  @media screen and (max-width: 767px) {
    max-width: 100%;
    width: 100%;
  }
`;

const AuthButton = styled.button`
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.1) 100%);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #fff;
  padding: 10px 22px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  backdrop-filter: blur(10px);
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
  
  &:hover {
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.25) 0%, rgba(255, 255, 255, 0.18) 100%);
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
    
    &::before {
      width: 300px;
      height: 300px;
    }
  }
  
  &:active {
    transform: translateY(0);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }
  
  @media screen and (max-width: 767px) {
    width: 100%;
    margin-top: 8px;
  }
`;

const AnimatedNavLink = styled(NavLink)`
  animation: slideIn 0.4s ease-out forwards;
  animation-delay: ${props => props.$delay || 0}ms;
  opacity: 0;
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateX(-20px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  @media screen and (min-width: 768px) {
    animation: none;
    opacity: 1;
  }
`;

export default function Header() {
  const { cartProducts } = useContext(CartContext);
  const { user, logout } = useAuth();
  const [mobileNavActive, setMobileNavActive] = useState(false);
  const cartCount = cartProducts?.length || 0;

  const handleLogout = async () => {
    await logout();
    setMobileNavActive(false);
  };

  const getUserDisplayName = (email) => {
    if (!email) return '';
    const name = email.split('@')[0];
    return name.length > 15 ? name.substring(0, 15) + '...' : name;
  };

  return (
    <StyledHeader>
      <Center>
        <Wrapper>
          <Logo href={"/"}>Store</Logo>
          <StyledNav $mobileNavActive={mobileNavActive}>
            <NavLinksGroup>
              <AnimatedNavLink href={"/"} $delay={50}>Home</AnimatedNavLink>
              <AnimatedNavLink href={"/products"} $delay={100}>All products</AnimatedNavLink>
              <AnimatedNavLink href={"/cart"} $delay={150}>Cart ({cartCount})</AnimatedNavLink>
              {user && (
                <AnimatedNavLink href={"/orders"} $delay={175}>Orders</AnimatedNavLink>
              )}
            </NavLinksGroup>
            {user ? (
              <UserSection>
                <UserEmail title={user.email}>
                  {getUserDisplayName(user.email)}
                </UserEmail>
                <AuthButton onClick={handleLogout}>Logout</AuthButton>
              </UserSection>
            ) : (
              <NavLinksGroup $right style={{ marginTop: '8px' }}>
                <AnimatedNavLink href={"/login"} $delay={200}>Login</AnimatedNavLink>
                <AnimatedNavLink href={"/register"} $delay={250}>Sign Up</AnimatedNavLink>
              </NavLinksGroup>
            )}
          </StyledNav>
          <NavButton onClick={() => setMobileNavActive((prev) => !prev)}>
            <BarsIcon />
          </NavButton>
        </Wrapper>
      </Center>
    </StyledHeader>
  );
}
