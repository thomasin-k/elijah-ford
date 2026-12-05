import React, { useEffect, useRef, useState } from "react"
import { graphql, useStaticQuery } from "gatsby"
import styled from "styled-components"
import WorkCard from "./workCard"

// presentational component for work cards

const ROWS = 5
// paintings numbered bou-30 and up are the December 2026 additions; a narrow
// gap (10% of a column) separates them from the older work
const FIRST_NEW_NUMBER = 30

const Grid = styled.div`
  --col: 750px;
  display: grid;
  grid-template-rows: repeat(${ROWS}, auto);
  grid-template-columns: ${props =>
    props.newCols
      ? `repeat(${props.newCols}, var(--col)) calc(var(--col) * 0.1)`
      : "none"};
  grid-auto-flow: column;
  grid-auto-columns: var(--col);
  grid-gap: 2rem;
  width: max-content;
  transform-origin: top left;
  transform: scale(${props => props.scaleAmount});
  background-color: ${props => props.theme.wall};

  @media only screen and (max-width: 810px) {
    --col: 300px;
  }

  @media only screen and (max-width: ${props => props.theme.mobileSize}) {
    --col: 250px;
  }
`

const Spacer = styled.div`
  grid-row: 1 / -1;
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

  // how many works at the start of the list are the new ones
  const slugNumber = (slug: string) =>
    parseInt(slug.split("-").pop() || "0", 10)
  let newCount = 0
  while (
    newCount < allWorks.length &&
    slugNumber(allWorks[newCount].node.slug) >= FIRST_NEW_NUMBER
  )
    newCount++
  const hasGap = newCount > 0 && newCount < allWorks.length
  const newCols = hasGap ? Math.ceil(newCount / ROWS) : 0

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
      <Grid scaleAmount={props.scaleAmount} newCols={newCols} ref={gridRef}>
        {allWorks.map((w: any, i: number) => (
          <React.Fragment key={w.node.title}>
            {hasGap && i === newCount && <Spacer data-spacer="true" />}
            <WorkCard
              title={w.node.title}
              image={w.node.thumb}
              slug={w.node.slug}
            />
          </React.Fragment>
        ))}
      </Grid>
    </Sizer>
  )
}

export default Works
