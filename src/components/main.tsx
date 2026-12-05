import React, { useEffect, useState, useRef } from "react"
import styled from "styled-components"
import ScrollContainer from "react-indiana-drag-scroll"
import Works from "./works"
import Zoom from "./zoom"

// logic component that wraps the works component

const DragContainer = styled(ScrollContainer)`
  height: 100vh;
  width: 100vw;
  overflow: scroll !important;
`

type MainProps = {
  initial: boolean
  scrollPos: number[]
  setInitial: (b: boolean) => void
  setScrollPos: (n: number[]) => void
  scaleAmount: number
  setScaleAmount: (n: number) => void
}

const Main = (props: MainProps) => {
  const container = useRef(null)
  const {
    initial,
    scrollPos,
    setInitial,
    setScrollPos,
    scaleAmount,
    setScaleAmount,
  } = props

  useEffect(() => {
    if (initial && container !== null) {
      const { scrollLeft, scrollTop } = container.current.container.current
      // on initial visit, or refresh, open centered on a random painting
      // (never on empty space)
      const el = container.current.getElement()
      const grid =
        el.firstElementChild && el.firstElementChild.firstElementChild
      const tiles = grid
        ? Array.from(grid.children).filter(
            (c: any) => !c.dataset || !c.dataset.spacer
          )
        : []
      if (tiles.length) {
        const tile: any = tiles[Math.floor(Math.random() * tiles.length)]
        const box = el.getBoundingClientRect()
        const r = tile.getBoundingClientRect()
        const x = r.left - box.left + el.scrollLeft + r.width / 2
        const y = r.top - box.top + el.scrollTop + r.height / 2
        el.scrollTo(
          Math.max(0, x - el.clientWidth / 2),
          Math.max(0, y - (el.clientHeight - 36) / 2)
        )
      }
      setInitial(false)
      setScrollPos([scrollLeft, scrollTop])
    } else if (!initial && container !== null) {
      // remember the scroll position when opening a new page
      container.current.getElement().scrollTo(scrollPos[0], scrollPos[1])
    }
  }, [])

  const handleScroll = () => {
    if (container !== null) {
      const { scrollLeft, scrollTop } = container.current.container.current
      setScrollPos([scrollLeft, scrollTop])
    }
  }

  return (
    <>
      <DragContainer onScroll={handleScroll} ref={container}>
        <Works scaleAmount={scaleAmount} />
      </DragContainer>
      <Zoom scaleAmount={scaleAmount} setScaleAmount={setScaleAmount} />
    </>
  )
}

export default Main
