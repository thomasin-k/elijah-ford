import React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import StaticPage from "../components/staticPage"
import Contact from "../components/contact"

const AboutPage = () => {
  return (
    <Layout>
      <SEO title="About" />
      <StaticPage title="About">
        <Contact />
      </StaticPage>
    </Layout>
  )
}

export default AboutPage
