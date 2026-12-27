import { useParams } from 'react-router-native'
import RepositoryItem from './RepositoryItem'
import Text from './Text'
import { useQuery } from '@apollo/client/react'
import { GET_REPOSITORY_BY_ID } from '../graphql/queries'
import { FlatList, View } from 'react-native'
import ReviewItem from './ReviewItem'
import ItemSeparator from './ItemSeparator'

const SingleRepositoryItem = () => {
  const { id } = useParams()
  const { data, loading, error } = useQuery(GET_REPOSITORY_BY_ID, {
    variables: { id },
    fetchPolicy: 'cache-and-network',
  })

  if (loading) {
    return <Text>Loading...</Text>
  }
  if (error) {
    return <Text>Something went wrong: {error.message}</Text>
  }
  const reviews = data?.repository ? data.repository.reviews.edges.map((el) => el.node) : []

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <ReviewItem review={item} />}
      ListHeaderComponent={
        <View style={{ marginBottom: 10 }}>
          <RepositoryItem item={data.repository} showGithubButton />
        </View>
      }
      keyExtractor={({ id }) => id}
    />
  )
}

export default SingleRepositoryItem
