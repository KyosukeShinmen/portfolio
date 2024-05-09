import type { GatsbyConfig } from "gatsby";

const path = require('path')

const config: GatsbyConfig = {
  siteMetadata: {
    title: `Kyosuke Shimmen`,
    siteUrl: `https://www.kshimmen.tokyo`,
    description: `This is My Home Page`,
  },
  // More easily incorporate content into your pages through automatic TypeScript type generation and better GraphQL IntelliSense.
  // If you use VSCode you can also use the GraphQL plugin
  // Learn more at: https://gatsby.dev/graphql-typegen
  graphqlTypegen: true,
  plugins: ["gatsby-plugin-postcss", {
    resolve: "gatsby-plugin-google-gtag",
    options: {
      "trackingIds": ['UA-115038792-2']
    }
  }, "gatsby-plugin-image", "gatsby-plugin-sitemap", {
    resolve: 'gatsby-plugin-manifest',
    options: {
      "icon": "src/images/icon.png",
    }
  }, "gatsby-plugin-sharp", "gatsby-transformer-sharp", {
    resolve: 'gatsby-source-filesystem',
    options: {
      "name": "images",
      "path": "./src/images/"
    },
    __key: "images"
  },
  {
    resolve: 'gatsby-plugin-root-import',
    options: {
      resolveModules: [path.join(__dirname, "src")]
    }
  },
  {
    resolve: "gatsby-plugin-react-svg",
    options: {
      rule: {
        include: /src/
      }
    }
  }
  ]
};

export default config;
