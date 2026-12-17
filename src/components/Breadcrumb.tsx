import Link from 'next/link'
import React from 'react'
import styles from '~/styles/Breadcrumb.module.css'

export const Breadcrumb: React.FC = () => {
  return (
    <ul className={styles.breadcrumb}>
      <li>
        <Link href="/" passHref>
          <a>Top</a>
        </Link>
      </li>
      <li>Blog</li>
    </ul>
  )
}
