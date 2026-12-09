import type { GatsbyNode } from 'gatsby'
import path from 'path'

const isProduction = process.env.NODE_ENV === 'production'

export const createSchemaCustomization: GatsbyNode['createSchemaCustomization'] = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemark implements Node {
      frontmatter: Frontmatter
      fields: MarkdownFields
    }
    type Frontmatter {
      title: String!
      summary: String
      date: Date @dateformat
      period: String
      role: String
      team: String
      category: String
      categoryLabel: String
      stack: [String]
      tags: [String]
      featured: Boolean
      order: Int
      draft: Boolean
    }
    type MarkdownFields {
      slug: String!
      collection: String!
    }
  `)
}

export const onCreateNode: GatsbyNode['onCreateNode'] = ({ node, getNode, actions }) => {
  if (node.internal.type !== 'MarkdownRemark' || !node.parent) return
  const file = getNode(node.parent) as unknown as { name: string; sourceInstanceName: string }
  actions.createNodeField({ node, name: 'slug', value: file.name })
  actions.createNodeField({ node, name: 'collection', value: file.sourceInstanceName })
}

type PagesQuery = {
  allMarkdownRemark: {
    nodes: Array<{
      id: string
      fields: { slug: string; collection: string }
      frontmatter: { draft: boolean | null }
    }>
  }
}

export const createPages: GatsbyNode['createPages'] = async ({ graphql, actions, reporter }) => {
  const result = await graphql<PagesQuery>(`
    query AllMarkdown {
      allMarkdownRemark(sort: [{ frontmatter: { order: ASC } }, { frontmatter: { date: DESC } }]) {
        nodes {
          id
          fields { slug collection }
          frontmatter { draft }
        }
      }
    }
  `)
  if (result.errors || !result.data) {
    reporter.panicOnBuild('Markdown の読み込みに失敗しました', result.errors)
    return
  }
  const published = result.data.allMarkdownRemark.nodes.filter(
    (n) => !(isProduction && n.frontmatter.draft)
  )
  const templates: Record<string, { base: string; component: string }> = {
    works: { base: '/works/', component: path.resolve('./src/templates/work.tsx') },
    blog: { base: '/blog/', component: path.resolve('./src/templates/blog-post.tsx') },
  }
  for (const [collection, t] of Object.entries(templates)) {
    const items = published.filter((n) => n.fields.collection === collection)
    items.forEach((node, i) => {
      actions.createPage({
        path: `${t.base}${node.fields.slug}/`,
        component: t.component,
        context: {
          id: node.id,
          prevId: items[i - 1]?.id ?? null,
          nextId: items[i + 1]?.id ?? null,
        },
      })
    })
  }
}
