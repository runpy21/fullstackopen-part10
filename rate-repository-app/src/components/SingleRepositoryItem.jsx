import { useParams } from 'react-router-native'
import RepositoryItem from './RepositoryItem'
import Text from './Text'
import { useQuery } from '@apollo/client/react'
import { GET_REPOSITORY_BY_ID } from '../graphql/queries'

const SingleRepositoryItem = () => {
  const { id } = useParams()
  const { data, loading, error } = useQuery(GET_REPOSITORY_BY_ID, { variables: { id } })

  if (loading) {
    return <Text>Loading...</Text>
  }
  if (error) {
    return <Text>Something went wrong: {error.message}</Text>
  }

  return (
    <>
      <RepositoryItem item={data.repository} showGIthubButton />
    </>
  )
}

export default SingleRepositoryItem
