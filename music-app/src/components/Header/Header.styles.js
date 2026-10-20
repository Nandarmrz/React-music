import styled from "styled-components";

export const HeaderContainer= styled.header `
background: ${({theme})=> theme.colors.primary};
color: white;
padding: ${({theme})=> theme.spacing.large};
text-align: center;
`;

export const HeaderTitle= styled.h1 `
margin:0;
font-size: 16px;
`;
