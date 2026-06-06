import styled from "styled-components";

const AlbumDetailsAlineacion = styled.p`
    text-align: center;
    margin-top: 50px;
`;

const AlbumDetailsContainer = styled.div`
    max-width: 800px;
    margin: 40px auto;
    padding: 20px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
`;

const AlbumDetailsButtonBack = styled.button`
    padding: 8px 16px;
    margin-bottom: 20px;
    cursor: pointer;
    background: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
`;

const AlbumDetailsImg = styled.img`
    width: 300px;
    height: grid-auto-flow;
    border-radius: 8px
`;

const AlbumDetailsTitle = styled.h1`
    margin: 0 0 10px 0;
    color: #333;
    font-weight: ${props => props.theme.fonts.weight.large};
`;

const AlbumDetailsArtist = styled.h3`
    margin: 0 0 20px 0;
    color: #28a745;
    font-weight: ${props => props.theme.fonts.weight.large};
`;

const AlbumDetailsDescripContainer = styled.div`
    margin-top: 30px;
    border-top: 1px solid #eee;
    padding-top: 20px;
`;

const AlbumDetailsDescrip = styled.p`
    line-height: 1.6;
    color: #555;
    text-align: justify;
`;

export {AlbumDetailsAlineacion,
    AlbumDetailsContainer,
    AlbumDetailsButtonBack,
    AlbumDetailsImg,
    AlbumDetailsTitle,
    AlbumDetailsArtist,
    AlbumDetailsDescripContainer,
    AlbumDetailsDescrip
}