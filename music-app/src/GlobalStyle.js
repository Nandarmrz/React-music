import { createGlobalStyle} from "styled-components";

const GlobalStyle= createGlobalStyle`

*{
box-sizing: border-box;
}

body {
margin: 0;
font-family: Arial, Helvetica, sans-serif;
background: ${({ theme})=> theme.colors.background};
color: ${({theme}) =>theme.colors.text};
}

button, input {
font: inherit;
}

button {
cursor: pointer;
}

a{
color: ${({theme})=> theme.colors.primary};
}
`;

export default GlobalStyle;