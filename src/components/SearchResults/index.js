import React, { Fragment } from 'react';
import { SearchResultsContainer, SearchResultsField, SearchResultsLegend, SearchResultsTitle, SearchResultsGrid } from './searchResultsStyles';

const SearchResults = ({searchSong}) => {
  
  return (
    <Fragment>
      <SearchResultsContainer>
         <SearchResultsField>
            <SearchResultsLegend>
              <SearchResultsTitle>Álbumes del Artista</SearchResultsTitle>
            </SearchResultsLegend>
            
            {/* 🛠️ Contenedor Grid de 4 columnas */}
            <SearchResultsGrid>
               {searchSong}
            </SearchResultsGrid>
          </SearchResultsField>
      </SearchResultsContainer>
    </Fragment>
  );
}

export default SearchResults;
 