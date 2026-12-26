import styled from "styled-components"

export const HeaderWrapper = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.75rem 2rem;
  background-color: #ffcb05;
  border-bottom: 4px solid #ffcb05;

  a {
    color: #9c5200;
    text-decoration: none;
    font-weight: 600;
  }
`

export const LogoContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;

  img,
  picture,
  .gatsby-image-wrapper {
    width: 32px;
    height: 32px;
  }
`