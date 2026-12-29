import { Alert, FlatList, View } from 'react-native'
import ReviewItem from './ReviewItem'
import { useMutation, useQuery } from '@apollo/client/react'
import { GET_CURRENT_USER } from '../graphql/queries'
import ItemSeparator from './ItemSeparator'
import Text from './Text'
import { DELETE_REVIEW } from '../graphql/mutations'

const MyReviews = () => {
  const { data, loading, error, refetch } = useQuery(GET_CURRENT_USER, {
    variables: {
      includeReviews: true,
    },
    fetchPolicy: 'cache-and-network',
  })
  const [deleteReview] = useMutation(DELETE_REVIEW)

  const onDelete = (reviewId) => {
    Alert.alert('Delete review', 'Are you sure you want to delete this review?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteReview({
              variables: {
                deleteReviewId: reviewId,
              },
            })
            await refetch()
          } catch (error) {
            Alert.alert('Error', error.message)
          }
        },
      },
    ])
  }

  if (loading && !data) return <Text>Loading...</Text>
  if (error) return <Text>{error.message}</Text>

  const reviews = data?.me?.reviews?.edges.map((edge) => edge.node) ?? []

  return (
    <FlatList
      data={reviews}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => <ReviewItem review={item} showRepository onDelete={onDelete} />}
      keyExtractor={({ id }) => id}
    />
  )
}
export default MyReviews
