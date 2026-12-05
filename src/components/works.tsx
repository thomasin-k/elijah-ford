import React, { useEffect, useRef, useState } from "react"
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

// sizes the scroll area to the zoomed grid, so zooming out leaves no empty
// space; the extra bottom padding keeps the last row clear of the bottom bar
const Sizer = styled.div`
  width: max-content;
  padding-bottom: 36px;
  background-color: ${props => props.theme.wall};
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

  const gridRef = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<{ w: number; h: number } | null>(null)

  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const measure = () => setSize({ w: el.offsetWidth, h: el.offsetHeight })
    measure()
    if (typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <Sizer
      style={
        size
          ? {
              width: size.w * props.scaleAmount,
              height: size.h * props.scaleAmount,
              overflow: "hidden",
            }
          : undefined
      }
    >
      <Grid scaleAmount={props.scaleAmount} ref={gridRef}>
        {allWorks.map((w: any) => (
          <WorkCard
            title={w.node.title}
            image={w.node.thumb}
            slug={w.node.slug}
            key={w.node.title}
          />
        ))}
      </Grid>
    </Sizer>
  )
}

export default Works
