import React from "react"
import Layout from "../components/layout"
import SEO from "../components/seo"
import StaticPage from "../components/staticPage"

const StorePage = () => {
  return (
    <Layout>
      <SEO title="Store" />
      <StaticPage title="Store">
        <p>Coming soon.</p>
      </StaticPage>
    </Layout>
  )
}

export default StorePage
