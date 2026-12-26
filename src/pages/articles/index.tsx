import * as React from "react"
import Seo from "../../components/seo"
import Layout from "../../components/layout"
import { HomeTitle } from "../../styles/homepageStyles"
import { graphql, Link } from "gatsby"
import { PokeBlogsProps } from "../../types/articles"
import { Ariticle } from "../../styles/articlePagesStyles"

export const query = graphql`
  query PokeBlogs {
    allMdx(sort: { frontmatter: { date: DESC } }) {
      nodes {
        frontmatter {
          date(formatString: "D MMMM YYYY")
          title
          slug
        }
        excerpt
      }
    }
  }
`
const PokeBlogs : React.FC<PokeBlogsProps> = ({data}) => {
    const {
      allMdx: { nodes },
    } = data;
  return (
  <Layout>
    <HomeTitle>PokeBlogs</HomeTitle>
    {nodes.map((node) => (
      <Ariticle key={node.id}>
      <Link to={ `${node.frontmatter.slug}` }>{node.frontmatter.title}</Link>
      <p>Posted: {node.frontmatter.date}</p>
      <p>{node.excerpt}</p>
      </Ariticle>
    ))}
  </Layout>
)
}

export const Head = () => <Seo title="Poke blogs" />

export default PokeBlogs
