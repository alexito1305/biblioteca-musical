import styled from "styled-components";

const AlbumCardArticle = styled.article`
    border: 1px solid #ccc;
    padding: 15px;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 4px 6px rgba(0,0,0,0.05);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
`;

const AlbumCardContainer = styled.div`
    img{
        width: 100%;
        height: auto;
        border-radius: 5px;
        margin-bottom: 10px;
    }

    h3{
        font-size: 1.1rem;
        margin: 10px 0 5px 0;
    }
    p{
        margin: 3px 0;
        font-size: 0.95rem;

        &.lanzamiento{
            font-size: 0.9rem;
            color: #666;
        }
    }
`;

const AlbumCardButton = styled.button`
    margin-top: 15px;
    padding: 8px 12px;
    border-radius: 5px;
    background: ${props => props.disabled ? '#6c757d' : '#28a745'};
    color: white;
    border: none;
    cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
    font-weight: bold;
    opacity: ${props => props.disabled ? 0.7 : 1};
    transition: all 0.2s ease;

    &:hover {
    background-color: ${props => props.disabled ? '#6c757d' : '#218838'}; 
  }

  &:active {
    transform: ${props => props.disabled ? 'none' : 'scale(0.98)'};
  }
`;
         
 export {AlbumCardArticle, AlbumCardContainer, AlbumCardButton}