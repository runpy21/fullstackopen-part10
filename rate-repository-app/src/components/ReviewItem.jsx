import { Pressable, StyleSheet, View } from 'react-native'
import Text from './Text'
import theme from '../../theme'
import format from 'date-fns/format'
import { useNavigate } from 'react-router-native'

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.backgroundSecondary,
  },
  dataContainer: {
    flexDirection: 'row',
    gap: 16,
    padding: 20,
    borderBottomWidth: 1,
    borderColor: theme.colors.backgroundPrimary,
  },
  divider: {
    height: 0.3,
    backgroundColor: theme.colors.backgroundPrimary,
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
  actionsContainer: {
    padding: 20,
    flexDirection: 'row',
    gap: 20,
  },
  actionButtons: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
  },
  deleteButton: {
    backgroundColor: theme.colors.error,
  },
  viewButton: {
    backgroundColor: theme.colors.primary,
  },
})

const ReviewItem = ({ review, showRepository = false, onDelete }) => {
  const navigate = useNavigate()
  const repositoryId = review.repository?.id

  return (
    <View style={styles.container}>
      <View style={styles.dataContainer}>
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
      {showRepository && <View style={styles.divider} />}
      {showRepository && (
        <View style={styles.actionsContainer}>
          <Pressable
            onPress={() => navigate(`/repository/${repositoryId}`)}
            style={[styles.actionButtons, styles.viewButton]}
          >
            <Text
              style={{ color: theme.colors.backgroundSecondary }}
              fontWeight={'bold'}
              fontSize={'subheading'}
            >
              View repository
            </Text>
          </Pressable>
          <Pressable
            onPress={() => onDelete(review.id)}
            style={[styles.actionButtons, styles.deleteButton]}
          >
            <Text
              style={{ color: theme.colors.backgroundSecondary }}
              fontWeight={'bold'}
              fontSize={'subheading'}
            >
              Delete review
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  )
}

export default ReviewItem
