import { StyleSheet, View } from 'react-native'
import Text from './Text'
import theme from '../../theme'
import format from 'date-fns/format'

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: theme.colors.backgroundSecondary,
    flexDirection: 'row',
    gap: 16,
  },
  ratingContainer: {
    width: 50,
    height: 50,
    borderRadius: 50 / 2,
    borderColor: theme.colors.primary,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  ratingElement: {
    color: theme.colors.primary,
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    textAlignVertical: 'center',
    includeFontPadding: false,
  },
  reviewContainer: {
    flex: 1,
    gap: 5,
  },
})

const ReviewItem = ({ review, showRepository = false }) => {
  return (
    <View style={styles.container}>
      <View style={styles.ratingContainer}>
        <Text style={styles.ratingElement}>{review.rating}</Text>
      </View>

      <View style={styles.reviewContainer}>
        <Text fontWeight="bold" fontSize="subheading">
          {showRepository ? review.repository.fullName : review.user.username}
        </Text>

        <Text>{format(new Date(review.createdAt), 'dd MMM yyyy')}</Text>
        <Text>{review.text}</Text>
      </View>
    </View>
  )
}

export default ReviewItem
