import React from 'react';

const Footer = ({footerMsg}) => {
    return(
        <footer>
                <nav>
                    <a href="https://www.facebook.com/">Facebook</a>
                    <a href="https://www.instagram.com/">Instagram</a>
                </nav>
                <div>
                    <small>
                       {footerMsg}
                    </small>
                </div>
        </footer> 
    )
}

export default Footer;