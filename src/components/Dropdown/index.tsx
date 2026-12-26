import React from "react"
import { pokemonTypeOptions } from "./helper"
import { Container, Option, Select } from "./styled"

const Dropdown = ({ setType}) => {
    return(
        <Container>
            <select onChange={e => setType(e.target.value)}>
                {pokemonTypeOptions.map(type => (
                    <Option key={type.id} value={type.value}>
                        {type.name}
                    </Option>
                ))}
            </select>
        </Container>
    )
}

export default Dropdown