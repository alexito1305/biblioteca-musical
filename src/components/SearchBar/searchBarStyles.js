import styled from "styled-components";

const SearchBarContainer = styled.div`
    text-align: center;
    margin: 20px 0;
`;

const SearchBarInput = styled.input`
    padding: 10px;
    width: 300px;
    margin-right: 10px;
    border-radius: 5px;
    border: 1px solid #ccc;
    display: block;
    margin: 0 auto 15px auto;

`;

const SearchBarButton = styled.button`
    padding: 10px 20px;
    border-radius: 5px;
    background: ${props => props.theme.colors.links};
    color: white;
    border: none;
    cursor: pointer;
`;

export {SearchBarContainer,
        SearchBarInput,
        SearchBarButton

}