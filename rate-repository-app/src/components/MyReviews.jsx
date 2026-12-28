import { FlatList, View } from 'react-native'
import ReviewItem from './ReviewItem'
import { useQuery } from '@apollo/client/react'
import { GET_CURRENT_USER } from '../graphql/queries'
import ItemSeparator from './ItemSeparator'
import Text from './Text'

const MyReviews = () => {
  const { data, loading, error } = useQuery(GET_CURRENT_USER, {
    variables: {
      includeReviews: true,
    },
    fetchPolicy: 'cache-and-network',
  })

  if (loading && !data) return <Text>Loading...</Text>
  if (error) return <Text>{error.message}</Text>

  const reviews = data?.me?.reviews?.edges.map((edge) => edge.node) ?? []

  console.log(reviews)
  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <ReviewItem review={item} showRepository />}
      keyExtractor={({ id }) => id}
    />
  )
}
export default MyReviews
