/**
 * Layout component that queries for data
 * with Gatsby's useStaticQuery component
 *
 * See: https://www.gatsbyjs.com/docs/use-static-query/
 */

import React from "react"

import BottomBar from "./bottomBar"
import { ThemeProvider } from "styled-components"
import { theme } from "../styles/theme"
import "./layout.css"

// wraps elements to inject global styles

const Layout = (props: any) => {
  return (
    <ThemeProvider theme={theme}>
      <main>{props.children}</main>
      <BottomBar />
    </ThemeProvider>
  )
}

export default Layout
