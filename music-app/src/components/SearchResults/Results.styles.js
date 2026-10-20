import styled from "styled-components";

export const ResultsContainer =styled.section `
display:grid;
grid-template-columns: repeat (auto-fill, minmax(200px, 1fr));
gap: ${({theme})=> theme.spacing.medium};
margin: ${({theme})=> theme.spacing.large} 0;
`;

export const AlbumCard= styled.article `
background: ${({theme})=> theme.colors.surface};
padding:${({theme})=> theme.spacing.medium};
border-radius: ${({theme})=> theme.borderRadius.medium};
box-shadow: 0 2px 8px #000000cc;
`;

export const AlbumTitle= styled.h3 `
color:${({theme})=> theme.colors.primary};
`;

export const DetailLink= styled.a `
margin-top:${({theme})=> theme.spacing.small};

`;
