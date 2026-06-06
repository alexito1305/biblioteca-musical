import styled from "styled-components";

const AppLoading = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 40px;
`;

const AppSpinner = styled.p`
    margin-top: 10px;
    color: #555;
`;

const AppContainer = styled.div`
    max-width: 1200px;
    margin: 20px auto;
    padding: 20px;
    text-align: center;
    background: #fff3cd;
    color: #856404;
    border: 1px solid #ffeeba;
    border-radius: 8px;
    font-weight: bold;
    box-shadow: 0 4px 6px rgba(0,0,0,0.02);

`;
         
export {AppLoading,
        AppSpinner,
        AppContainer

}