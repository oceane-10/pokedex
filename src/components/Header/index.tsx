import * as React from "react"
import { Link, useStaticQuery, graphql } from "gatsby"
import { HeaderWrapper, LogoContainer } from "./styled"
import { GatsbyImage, getImage } from "gatsby-plugin-image"

const Header = ({ siteTitle }) => {
  const data = useStaticQuery(
    graphql`
      query HeaderLogoQuery {
        allImageSharp {
          nodes {
            gatsbyImageData
          }
        }
      }
    `
  )

  const logoImage = getImage(data?.allImageSharp?.nodes[0])

  return (
    <HeaderWrapper>
      <Link to="/">{siteTitle}</Link>
      <LogoContainer>
        <Link to="/">
          {logoImage && (
            <GatsbyImage image={logoImage} alt="pokemon logo" />
          )}
        </Link>
      </LogoContainer>
      <Link to="/articles">Articles</Link>
    </HeaderWrapper>
  )
}

export default Header