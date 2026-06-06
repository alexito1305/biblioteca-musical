import styled from "styled-components";

const FooterStyles = styled.footer`
    background-color: ${props => props.theme.colors.secondary};
    color: #ffffff;
    padding: 24px 16px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    width: 100%;
    box-sizing: border-box;
    margin-top: auto;
`;

const FooterNav = styled.nav`
    display: flex;
    align-items: center;
    gap: 16px;
`;

const FooterLink = styled.a`
    color: #ffffff;
    font-family: ${props => props.theme.fonts.base};
    font-size: ${props => props.theme.fonts.size.medium};
    text-decoration: none;
    transition: color 0.2s ease-in-out;

    &:hover {
        color: ${props => props.theme.colors.primary};
    }
`;

const Separator = styled.span`
    color: rgba(255, 255, 255, 0.4);
    font-size: ${props => props.theme.fonts.size.small};
    user-select: none;
`;

const CopyrightContainer = styled.div`
    text-align: center;
    font-family: ${props => props.theme.fonts.base};
    color: rgba(255, 255, 255, 0.7);
    
    small {
        font-size: ${props => props.theme.fonts.size.small};
    }
`;

export {FooterStyles,
                FooterNav,
                FooterLink,
                Separator,
                CopyrightContainer
                }