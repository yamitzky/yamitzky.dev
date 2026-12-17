import { x } from '@xstyled/emotion'
import React, { ComponentProps } from 'react'

export const Skill: React.FC<ComponentProps<typeof x.section>> = (props) => {
  return (
    <x.section {...props}>
      <h2 id="skill">😻 スキル 😻</h2>
      <ul>
        <li>TypeScript, React, Next.js, Gatsby</li>
        <li>Vue, Vuex, Electron, Nuxt.js</li>
        <li>Python</li>
        <li>GraphQL</li>
        <li>Serverless</li>
        <li>BigQuery</li>
        <li>AWS, GCP, Firebase</li>
        <li>Machine Learning</li>
        <li>Scala</li>
        <li>Go</li>
        <li>Docker 🐳</li>
        <li>HTML/CSS</li>
        <li>Ruby</li>
      </ul>
    </x.section>
  )
}
