import styled from "styled-components";

export const SongCard = styled.div `
background: ${({theme})=> theme.colors.surface};
padding: ${({theme})=> theme.spacing.medium};
margin-bottom:${({theme})=> theme.spacing.medium};
border-radius: ${({theme})=> theme.borderRadius.medium};
box-shadow: 0 2px 8px #000000cc;
transition: transform 0.2s ease;

&:hover{
transform: translateY(-3px);
}
`;

export const SongTitle= styled.h3 `
color:${({theme})=>theme.colors.primary};
margin-top: 0;
margin-bottom: ${({theme})=>theme.spacing.small};
`;

export const SongInfo= styled.p `
color: ${({theme})=>theme.colors.text};
margin:${({theme})=>theme.spacing.small}0;
`; 

export const AddButton=styled.button `
background: ${({theme, $added})=> $added ? theme.colors.success : theme.colors.primary};
color:white;
padding: 10px 16px;
border:none;
border-radius:${({theme})=>theme.borderRadius.small};
transition: background 0.2s ease;

&:hover {
background: ${({theme, $added})=> $added ? "#166534" : theme.colors.secondary};
transform: translateY(-2px);
}
`;

