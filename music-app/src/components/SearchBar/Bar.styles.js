import styled from "styled-components";

export const SearchForm = styled.form `
display: flex;
gap: ${({theme})=>theme.spacing.small};
margin:${({theme})=> theme.spacing.large} 0;
`;

export const SearchInput= styled.input `
flex: 1;
padding:12px;
border:1px solid #d1d5db;
border-radius: ${({theme})=> theme.borderRadius.small};
`;

export const SearchButton= styled.button `
padding:12px 20px;
border:none;
border-radius:${({theme})=> theme.borderRadius.small};
background:${({theme, $disabled})=> $disabled ? theme.colors.muted : theme.colors.primary};
color:white;

& {
    opacity: 0.9;
}
`;
