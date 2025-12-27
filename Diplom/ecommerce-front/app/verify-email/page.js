"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import styled from "styled-components";
import Center from "../../components/Centre";
import Header from "../../components/Header";
import Button from "../../components/Button";
import Link from "next/link";

const Container = styled.div`
  min-height: calc(100vh - 80px);
  display: flex;
  align-items: center;
  padding: 40px 0;
`;

const StyledContainer = styled.div`
  max-width: 500px;
  width: 100%;
  margin: 0 auto;
  padding: 40px;
  background-color: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
`;

const Title = styled.h1`
  font-size: 32px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #222;
`;

const Message = styled.div`
  padding: 16px;
  border-radius: 8px;
  margin-bottom: 24px;
  font-size: 14px;
`;

const SuccessMessage = styled(Message)`
  color: #2e7d32;
  background-color: #e8f5e9;
  border-left: 4px solid #2e7d32;
`;

const ErrorMessage = styled(Message)`
  color: #d32f2f;
  background-color: #ffebee;
  border-left: 4px solid #d32f2f;
`;

const LoadingMessage = styled(Message)`
  color: #1976d2;
  background-color: #e3f2fd;
  border-left: 4px solid #1976d2;
`;

const InfoText = styled.p`
  color: #666;
  margin-bottom: 24px;
  line-height: 1.6;
`;

const Spinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid rgba(25, 118, 210, 0.3);
  border-radius: 50%;
  border-top-color: #1976d2;
  animation: spin 1s ease-in-out infinite;
  margin-right: 10px;

  @keyframes spin {
    to { transform: rotate(360deg); }
  }
`;

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const verifyEmail = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setStatus("error");
        setMessage("Verification token is missing");
        return;
      }

      try {
        const res = await fetch(`/api/auth/verify-email?token=${token}`);
        const data = await res.json();

        if (res.ok) {
          setStatus("success");
          setMessage(data.message);
          setTimeout(() => {
            router.push("/login");
          }, 3000);
        } else {
          setStatus("error");
          setMessage(data.error || "Error verifying email");
        }
      } catch (error) {
        setStatus("error");
        setMessage("Error verifying email");
      }
    };

    verifyEmail();
  }, [searchParams, router]);

  return (
    <>
      <Header />
      <Container>
        <Center>
          <StyledContainer>
            <Title>Verify Your Email</Title>

            {status === "loading" && (
              <>
                <LoadingMessage>
                  <Spinner />
                  Verifying your email...
                </LoadingMessage>
              </>
            )}

            {status === "success" && (
              <>
                <SuccessMessage>{message}</SuccessMessage>
                <InfoText>
                  You will be redirected to the login page in a few seconds...
                </InfoText>
                <Button $primary as={Link} href="/login" style={{ padding: "14px 32px" }}>
                  Go to Login
                </Button>
              </>
            )}

            {status === "error" && (
              <>
                <ErrorMessage>{message}</ErrorMessage>
                <InfoText>
                  The verification link may have expired or is invalid. Please try registering again.
                </InfoText>
                <Button $primary as={Link} href="/register" style={{ padding: "14px 32px" }}>
                  Register Again
                </Button>
              </>
            )}
          </StyledContainer>
        </Center>
      </Container>
    </>
  );
}
