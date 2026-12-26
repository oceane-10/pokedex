export type AllPokemonType = {
    allPokemon: {
     nodes: {
       types: string[]
       image: string
       id: number
       name: string
     }[]
     totalCount: number
    }
  }