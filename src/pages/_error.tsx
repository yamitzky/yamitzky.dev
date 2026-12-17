import { NextPage, NextPageContext } from 'next'

interface Props {
  message: string
}

const Error: NextPage<Props> = ({ message }) => {
  return <p>{message}</p>
}

export const getInitialProps = ({
  err,
}: NextPageContext): { message?: string } => {
  return { message: err?.message }
}

export default Error
