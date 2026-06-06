import styled from "styled-components";

const SearchResultsContainer = styled.div`
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px;
`;

const SearchResultsField = styled.fieldset`
    border-radius: 10px;
    border: 2px solid #ccc;
    padding: 20px;
`;

const SearchResultsLegend = styled.legend`
    padding: 0 10px;
`;

const SearchResultsTitle = styled.h2`
    font-size: ${props => props.theme.fonts.size.large};
    font-weight: ${props => props.theme.fonts.weight.large};
`;

const SearchResultsGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
    margin-top: 15px;
`;

export {SearchResultsContainer,
        SearchResultsField,
        SearchResultsLegend,
        SearchResultsTitle,
        SearchResultsGrid
}