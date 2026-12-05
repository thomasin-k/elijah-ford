import React, { useState } from "react"
import styled from "styled-components"
import Link from "gatsby-plugin-transition-link/AniLink"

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
  background-color: ${props => props.theme.wall};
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

const MenuButton = styled.button`
  background: none;
  border: none;
  padding: 0 0 0 10px;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 14px;
  width: 30px;

  &:focus {
    outline: none;
  }

  span {
    display: block;
    width: 20px;
    height: 2px;
    background-color: ${props => props.theme.blue};
  }
`

const Menu = styled.div`
  position: fixed;
  right: 0;
  bottom: 36px;
  display: flex;
  flex-direction: column;
  background-color: ${props => props.theme.wall};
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
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </MenuButton>
      </Bar>
    </>
  )
}

export default BottomBar
