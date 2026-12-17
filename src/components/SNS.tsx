import { x } from '@xstyled/emotion'
import React, { ComponentProps } from 'react'

export const SNS: React.FC<ComponentProps<typeof x.section>> = (props) => {
  return (
    <x.section {...props}>
      <h2 id="sns">🧙‍♂️ SNS 🧙‍♂️</h2>
      <ul>
        <li>
          <a href="https://twitter.com/yamitzky">Twitter</a>
        </li>
        <li>
          <a href="https://facebook.com/yamitzky">Facebook</a>
        </li>
        <li>
          <a href="https://speakerdeck.com/yamitzky">Speaker Deck</a>
        </li>
        <li>
          <a href="https://github.com/yamitzky">GitHub</a>
        </li>
        <li>
          <a href="https://hub.docker.com/r/yamitzky">Docker Hub</a>
        </li>
        <li>mail: negiga@gmail.com</li>
      </ul>
    </x.section>
  )
}
