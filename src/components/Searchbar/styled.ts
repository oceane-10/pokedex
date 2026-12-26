import styled from "styled-components"

export const Container = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 1rem auto;
    width: 100%;
    max-width: 400px;
`

export const Search = styled.input`
    width: 100%;
    padding: 0.5rem 1rem;
    border-radius: 20px;
    border: 2px solid ${({ theme }) => theme.colors.border};
    font-size: 1rem;
    outline: none;

    :focus {
        border-color: ${({ theme }) => theme.colors.primary};
    }
`