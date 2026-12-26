import * as React from "react"

import Layout from "../components/layout"
import Seo from "../components/seo"
import { FilterContainer, HomeTitle, PokemonGrid } from "../styles/homepageStyles"
import { graphql, Link } from "gatsby"
import { AllPokemonType } from "../types/pokemon"
import PokemonCard from "../components/PokemonCard"
import SearchBar from "../components/Searchbar"
import Dropdown from "../components/Dropdown"


export const PageQuery = graphql`
query AllPokemonQuery {
  allPokemon {
    nodes {
      types
      image
      id
      name
    }
    totalCount
  }
}
`
type IndexPageProps = {
  data:AllPokemonType;
}

const IndexPage: React.FC<IndexPageProps> = ({data}) => {
  const numberOfPokemon = data?.allPokemon?.totalCount;
  const allPokemon = data?.allPokemon?.nodes

  const [search, setSearch] = React.useState("");
  const [type, setType] = React.useState("");
  console.log(type, search);

  return (
  <Layout>
    <FilterContainer>
      <h1>Pokedex</h1>
      <p>Nombre de pokémons : {numberOfPokemon}</p>
      <p>
        Recherchez un Pokémon par son nom, utilisez le menu déroulant pour sélectionner un type de Pokémon, 
        ou combinez les deux méthodes.
      </p>
      <SearchBar search={search} setSearch={setSearch} />
      <Dropdown setType={setType}/>
    </FilterContainer>
    <PokemonGrid>
      {allPokemon
        ?.filter(pokemon => {
          if (!type && !search) return pokemon
          if (type && !search){
            return pokemon.types.includes(type)   
          }
          if (!type && search) {
            return pokemon.name.toLowerCase().includes(search.toLowerCase()) 
          }
          if (type && search) {
            return (
              pokemon.types.includes(type) &&
              pokemon.name.toLowerCase().includes(search.toLowerCase())
            )
          }
        })

      ?.map((pokemon, index) => (
        <Link to={`/pokemon/${pokemon.name}`} key={pokemon.id}>
        <PokemonCard index={index} pokemon={pokemon} />
        </Link>
      ))}
    </PokemonGrid>
  </Layout>
)
}

export const Head = () => <Seo title="Home" />

export default IndexPage
