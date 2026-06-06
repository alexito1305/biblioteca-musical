import React from 'react';
import { HeaderStyles, HeaderTitle } from './headerStyles';

const Header = ({appName}) => {
    return(
        <header>
            <HeaderStyles>{appName}</HeaderStyles>
            <HeaderTitle>Bienvenido a mi PlayList</HeaderTitle>
        </header>
    )
}
  
export default Header;