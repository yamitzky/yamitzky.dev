import React, { ComponentProps } from 'react'
import styles from '~/styles/Profile.module.css'
import Image from 'next/image'
import yamitzkyPic from '../../public/yamitzky.png'
import ogapiPic from '../../public/ogasahara.jpg'
import { x } from '@xstyled/emotion'

// .top p {
//   text-align: left;
//   width: 80%;
//   margin: auto;
// }

// .photo {
//   margin-left: 24px;
//   box-shadow: 1px 1px 4px 0px rgba(0, 0, 0, 0.5);
//   border-radius: 4px;
// }

// @media only screen and (max-width: 600px) {
//   .photo {
//     margin-left: 8px;
//   }
//   .top p {
//     width: 90%;
//   }
// }

export const Profile: React.FC<ComponentProps<typeof x.section>> = (props) => {
  return (
    <x.section textAlign="center" {...props}>
      <Image src={yamitzkyPic} width="127" height="128" alt="yamitzky's icon" />
      <Image
        src={ogapiPic}
        width="127"
        height="128"
        alt="ogasahara's photo"
        className={styles.photo}
      />
      <h1>I&apos;m 小笠原みつき(@yamitzky), a developer.</h1>
      <p>
        JX通信社
        取締役CDO。サーバーレスとPythonとReactとBigQueryをこよなく愛する。登壇・執筆依頼と美味しいガパオの情報は
        Twitter
        でお願いします。(メールは迷惑メールと一緒に見逃してしまう可能性があります)
      </p>
    </x.section>
  )
}
