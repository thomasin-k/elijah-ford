import React, { useEffect, useLayoutEffect, useState, useRef } from "react"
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

// height of the fixed bottom bar, so "the middle" means the visible middle
const BAR = 36
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect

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

  // the point of the wall at the middle of the screen, in unzoomed units,
  // so zooming keeps that point in the middle instead of the top-left
  const scaleRef = useRef(scaleAmount)
  const centerRef = useRef<{ x: number; y: number } | null>(null)

  const rememberCenter = () => {
    if (!container.current) return
    const el = container.current.getElement()
    centerRef.current = {
      x: (el.scrollLeft + el.clientWidth / 2) / scaleRef.current,
      y: (el.scrollTop + (el.clientHeight - BAR) / 2) / scaleRef.current,
    }
  }

  useIsoLayoutEffect(() => {
    if (scaleRef.current === scaleAmount) return
    if (!centerRef.current) rememberCenter()
    scaleRef.current = scaleAmount
    const el = container.current && container.current.getElement()
    const c = centerRef.current
    if (el && c) {
      el.scrollTo(
        Math.max(0, c.x * scaleAmount - el.clientWidth / 2),
        Math.max(0, c.y * scaleAmount - (el.clientHeight - BAR) / 2)
      )
    }
  }, [scaleAmount])

  const handleScroll = () => {
    if (container !== null) {
      const { scrollLeft, scrollTop } = container.current.container.current
      setScrollPos([scrollLeft, scrollTop])
      // ignore the scroll event caused by our own re-centering on zoom
      if (scaleRef.current === scaleAmount) rememberCenter()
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
