import React, { useState } from "react"
import styled from "styled-components"
import Link from "gatsby-plugin-transition-link/AniLink"
import eye from "../images/eye.png"
import info from "../images/info.png"

// thin bar fixed to the bottom of every page, with the name and a menu

const Bar = styled.nav`
  position: fixed;
  left: 0;
  bottom: 0;
  width: 100%;
  height: 36px;
  box-sizing: border-box;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: white;
  border-top: 1px solid ${props => props.theme.blue};
  color: ${props => props.theme.blue};
  z-index: 20;
`

const Name = styled.div`
  font-size: 14px;
  letter-spacing: 3px;
  line-height: 1;
  padding-top: 2px;
`

// the eye from the painting pages; every few seconds it slowly blinks and
// turns into the red "information", then back, to invite a click
const MenuButton = styled.button`
  position: relative;
  width: 70px;
  height: 36px;
  margin-right: -10px;
  padding: 0;
  border: none;
  background: none;
  cursor: pointer;

  &:focus {
    outline: none;
  }

  img {
    position: absolute;
    right: 0;
    pointer-events: none;
  }

  .eye {
    height: 46px;
    bottom: -6px;
    transform-origin: 50% 45%;
    animation: eyeCycle 9s ease-in-out infinite;
  }

  .info {
    height: 72px;
    bottom: -10px;
    opacity: 0;
    animation: infoCycle 9s ease-in-out infinite;
  }

  &:hover .eye,
  &.open .eye {
    animation: none;
    opacity: 0;
  }

  &:hover .info,
  &.open .info {
    animation: none;
    opacity: 1;
  }

  @keyframes eyeCycle {
    0%,
    40% {
      opacity: 1;
      transform: scaleY(1);
    }
    46% {
      opacity: 1;
      transform: scaleY(0.08);
    }
    52% {
      opacity: 1;
      transform: scaleY(1);
    }
    60% {
      opacity: 0;
      transform: scaleY(1);
    }
    86% {
      opacity: 0;
    }
    96%,
    100% {
      opacity: 1;
    }
  }

  @keyframes infoCycle {
    0%,
    54% {
      opacity: 0;
    }
    64%,
    84% {
      opacity: 1;
    }
    94%,
    100% {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .eye,
    .info {
      animation: none;
    }
  }
`

const Menu = styled.div`
  position: fixed;
  right: 0;
  bottom: 36px;
  display: flex;
  flex-direction: column;
  background-color: white;
  border: 1px solid ${props => props.theme.blue};
  border-bottom: none;
  z-index: 20;

  a {
    color: ${props => props.theme.blue};
    font-size: 14px;
    letter-spacing: 3px;
    padding: 10px 24px;

    &:hover {
      background-color: ${props => props.theme.blue};
      color: white;
    }
  }
`

const BottomBar = () => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {open && (
        <Menu>
          <Link fade to="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link fade to="/store" onClick={() => setOpen(false)}>
            Store
          </Link>
          <Link fade to="/about" onClick={() => setOpen(false)}>
            About
          </Link>
        </Menu>
      )}
      <Bar>
        <Name>
          <Link fade to="/">
            Elijah Ford
          </Link>
        </Name>
        <MenuButton
          className={open ? "open" : ""}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <img className="eye" src={eye} alt="" />
          <img className="info" src={info} alt="" />
        </MenuButton>
      </Bar>
    </>
  )
}

export default BottomBar
