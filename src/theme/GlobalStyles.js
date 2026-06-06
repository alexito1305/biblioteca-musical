import { createGlobalStyle } from "styled-components";
import reset from "styled-reset";

const GlobalStyles = createGlobalStyle`
    ${reset}
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
    }

    body {
        font-family: ${props => props.theme.fonts.base || '"Segoe UI", Roboto, sans-serif'};
    }
`;

export default GlobalStyles;