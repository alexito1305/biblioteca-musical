import React from 'react';
import {FooterStyles, FooterNav, FooterLink, Separator, CopyrightContainer} from './footerStyles';

const Footer = ({footerMsg}) => {
    return(
        <FooterStyles>
                <FooterNav>
                    <FooterLink href="https://www.facebook.com/">Facebook</FooterLink>
                    <Separator>|</Separator>
                    <FooterLink href="https://www.instagram.com/">Instagram</FooterLink>
                </FooterNav>
                <CopyrightContainer>
                    <small>
                       {footerMsg}
                    </small>
                </CopyrightContainer>
        </FooterStyles> 
    )
}

export default Footer;