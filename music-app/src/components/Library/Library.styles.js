import styled from "styled-components";

export const LibraryContainer = styled.div`
  width: 100%;
  max-width: 800px;
  margin: 20px auto;
  padding: ${({ theme }) => theme.spacing.large};
`;

export const LibraryTitle = styled.h2`
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

export const EmptyMessage = styled.p`
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({theme})=> theme.spacing.medium};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
`;