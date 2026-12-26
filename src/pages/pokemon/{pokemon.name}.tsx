import React from "react"
import Layout from "../../components/Layout"
import { graphql } from "gatsby"
import PokemonCard from "../../components/PokemonCard"
import { BackButton, TextContainer } from "../../styles/pokemonStyles"

export const pageQuery = graphql`
query PokemonQuery($name: String!) {
  allPokemon(filter: {name: {eq: $name}}) {
    nodes {
      stats {
        attack
        hp
        special_attack
        special_defense
        speed
        defense
      }
      name
      id
      types
      image
    }
  }
}
`

type IndividualPokemonProps = {
  data: {
    allPokemon: {
      nodes: any[]
    }
  }
}

const IndividualPokemon: React.FC<IndividualPokemonProps> = ({ data }) => {
    console.log(data, "individual pokemon data")
    const pokemon = data?.allPokemon?.nodes[0];

    if (!pokemon) return null;

    return (
        <Layout>
            <BackButton to="/">&#8592;</BackButton>
            <PokemonCard pokemon={pokemon} index={0} />
            <TextContainer>
                <p>
                    <strong>Types du pokemon:</strong> {pokemon.types.join(",")}
                </p>
                <p>
                    <strong>Attaque:</strong> {pokemon.stats.attack}
                </p>
                <p>
                    <strong>Defense:</strong> {pokemon.stats.defense}
                </p>
                <p>
                    <strong>Attaque speciale:</strong> {pokemon.stats.special_attack}
                </p>
                <p>
                    <strong>HP:</strong> {pokemon.stats.hp}
                </p>
                <p>
                    <strong>defense speciale:</strong> {pokemon.stats.special_defense}
                </p>
                <p>
                    <strong>vitesse:</strong> {pokemon.stats.speed}
                </p>
            </TextContainer>
        </Layout>
    )
}

export default IndividualPokemon