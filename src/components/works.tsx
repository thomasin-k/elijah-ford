import React from "react"
import { graphql, useStaticQuery } from "gatsby"
import styled from "styled-components"
import WorkCard from "./workCard"

// presentational component for work cards

const Grid = styled.div`
  display: grid;
  grid-template-rows: repeat(5, auto);
  grid-auto-flow: column;
  grid-auto-columns: 750px;
  grid-gap: 2rem;
  width: max-content;
  transform-origin: top left;
  transform: scale(${props => props.scaleAmount});
  background-color: ${props => props.theme.wall};

  @media only screen and (max-width: 810px) {
    grid-auto-columns: 300px;
  }

  @media only screen and (max-width: ${props => props.theme.mobileSize}) {
    grid-auto-columns: 250px;
  }
`

type WorksProps = {
  scaleAmount: number
}

const Works = (props: WorksProps) => {
  const data = useStaticQuery(graphql`
    query MyQuery {
      allWorksJson {
        edges {
          node {
            title
            slug
            thumb {
              childImageSharp {
                fluid(maxWidth: 1440) {
                  ...GatsbyImageSharpFluid
                }
              }
            }
          }
        }
      }
    }
  `)

  const allWorks = data.allWorksJson.edges

  return (
    <Grid scaleAmount={props.scaleAmount}>
      {allWorks.map((w: any) => (
        <WorkCard
          title={w.node.title}
          image={w.node.thumb}
          slug={w.node.slug}
          key={w.node.title}
        />
      ))}
    </Grid>
  )
}

export default Works
