import { useState } from 'react'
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
  const [loadingMore, setLoadingMore] = useState(false)

  const { data, loading, error, fetchMore } = useQuery(GET_REPOSITORY_BY_ID, {
    variables: {
      id,
      first: 2,
    },
    fetchPolicy: 'cache-and-network',
  })

  if (loading && !data) {
    return <Text>Loading...</Text>
  }

  if (error) {
    return <Text>Something went wrong: {error.message}</Text>
  }

  const repository = data?.repository
  const reviews = repository?.reviews?.edges.map((el) => el.node) ?? []
  const pageInfo = repository?.reviews?.pageInfo

  const onEndReached = async () => {
    if (!pageInfo?.hasNextPage || loadingMore) {
      return
    }

    setLoadingMore(true)

    try {
      await fetchMore({
        variables: {
          id,
          first: 5,
          after: pageInfo.endCursor,
        },
      })
    } catch (error) {
      console.error(error)
    } finally {
      setLoadingMore(false)
    }
  }

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <ReviewItem review={item} />}
      ListHeaderComponent={
        <View style={{ marginBottom: 10 }}>
          <RepositoryItem item={repository} showGithubButton />
        </View>
      }
      ListFooterComponent={loadingMore ? <Text>Loading more reviews...</Text> : null}
      keyExtractor={({ id }) => id}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
    />
  )
}

export default SingleRepositoryItem
