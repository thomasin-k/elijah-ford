import React from "react"
import styled from "styled-components"
import Slider from "@material-ui/core/Slider"

const Container = styled.div`
  position: fixed;
  bottom: 100px;
  right: 20px;
  z-index: 10;
  height: 200px;
  color: #001e82;

  p {
    transform: rotate(90deg);
  }
`

// a thicker line, with a wide clickable area so a click anywhere along it
// jumps straight to that zoom level
const ZoomSlider = styled(Slider)`
  &.MuiSlider-root {
    color: #001e82;
    cursor: pointer;
  }

  &.MuiSlider-root.MuiSlider-vertical {
    padding: 0 18px;
  }

  &.MuiSlider-vertical .MuiSlider-rail,
  &.MuiSlider-vertical .MuiSlider-track {
    width: 5px;
    border-radius: 3px;
  }

  &.MuiSlider-vertical .MuiSlider-rail {
    opacity: 0.35;
  }

  &.MuiSlider-vertical .MuiSlider-thumb {
    width: 14px;
    height: 14px;
    margin-left: -4.5px;
    margin-bottom: -7px;
  }
`

// holds the slider line with a + at its top and a - at its bottom
const Track = styled.div`
  position: relative;
  height: 100%;
`

const Step = styled.button`
  position: absolute;
  left: -14px;
  padding: 0;
  border: none;
  background: none;
  color: #001e82;
  font-family: inherit;
  font-size: 16px;
  line-height: 1;
  cursor: pointer;

  &:focus {
    outline: none;
  }

  &.plus {
    top: -4px;
  }

  &.minus {
    bottom: -4px;
  }
`

const MIN = 0.2
const MAX = 3.75 // 25% closer than the original 3x
const STEP = 0.2

type ZoomProps = {
  scaleAmount: number
  setScaleAmount: (n: number) => void
}
const Zoom = (props: ZoomProps) => {
  const { scaleAmount, setScaleAmount } = props

  const handleChange = (event: any, newValue: any) => {
    setScaleAmount(newValue)
  }

  const zoomBy = (amount: number) => {
    const next = Math.round((scaleAmount + amount) * 10) / 10
    setScaleAmount(Math.min(MAX, Math.max(MIN, next)))
  }
  return (
    <Container>
      <p>Zoom</p>
      <Track>
        <Step
          className="plus"
          aria-label="Zoom in"
          onClick={() => zoomBy(STEP)}
        >
          +
        </Step>
        <ZoomSlider
          defaultValue={1}
          value={scaleAmount}
          onChange={handleChange}
          orientation="vertical"
          min={MIN}
          max={MAX}
          step={0.1}
          aria-labelledby="continuous-slider"
        />
        <Step
          className="minus"
          aria-label="Zoom out"
          onClick={() => zoomBy(-STEP)}
        >
          −
        </Step>
      </Track>
    </Container>
  )
}

export default Zoom
