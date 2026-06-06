import { Link } from "react-router-dom";
import styled from "styled-components";

const CollectionContainer = styled.div`
    max-width: 1200px;
    margin: 40px auto;
    padding: 20px;
`;

const CollectionField = styled.fieldset`
    border-radius: 10px;
    border: 2px solid #ccc;
    padding: 20px;
    background: #fff;
`;

const CollectionPlaylistTitle = styled.h2`
    font-size: ${props => props.theme.fonts.size.medium};
    font-weight: ${props => props.theme.fonts.weight.normal};
`;

const CollectionPlaylistWarn = styled.p`
    color: #777;
    font-style: italic;
    text-align: center;
    padding: 20px 0;
`;

const CollectionUl = styled.ul`
    list-style-type: none;
    padding: 0;
    margin: 0;
`;

const CollectionList = styled.li`
    padding: 15px 20px;
    border-bottom: 1px solid #eee;
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #f9f9f9;
    margin-bottom: 8px;
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(0,0,0,0.02);
`;
const CollectionItems = styled.div`
    strong{
        color: #28a745;
        font-size: 1.05rem;
    };
    span{
        color: #666;
        margin-left: 10px;
    }
`;
const CollectionAlbumContainer = styled.div`
    display: flex;
    gap: 10px;
`;

const CollectionLink = styled(Link)`
    background: #17a2b8;
    color: white;
    text-decoration: none;
    padding: 6px 12px;
    border-radius: 4px;
    font-size: 0.85rem;
    font-weight: bold;
    display: inline-block
`;

const CollectionButtonQuitar = styled.button`
    background: #dc3545;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: bold;
`;

export {CollectionContainer,
        CollectionField,
        CollectionPlaylistTitle,
        CollectionPlaylistWarn,
        CollectionUl,
        CollectionList,
        CollectionItems,
        CollectionAlbumContainer,
        CollectionLink,
        CollectionButtonQuitar
}