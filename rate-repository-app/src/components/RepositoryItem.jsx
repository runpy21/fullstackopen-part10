import { Image, Pressable, StyleSheet, View } from 'react-native'
import theme from '../../theme'
import RepositoryStats from './RepositoryStats'
import Text from './Text'
import * as Linking from 'expo-linking'

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: theme.colors.backgroundSecondary,
  },
  repositoryInfo: {
    flexDirection: 'row',
    gap: 20,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 4,
  },
  textContainer: {
    flex: 1,
    gap: 5,
  },
  language: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primary,
    color: '#ffffff',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 4,
  },
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 12,
    borderRadius: 4,
    alignItems: 'center',
    marginTop: 15,
  },
})

const RepositoryItem = ({ item, showGIthubButton = false }) => {
  return (
    <View testID="repositoryItem" style={styles.container}>
      <View style={styles.repositoryInfo}>
        <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />
        <View style={styles.textContainer}>
          <Text fontWeight="bold" fontSize="subheading">
            {item.fullName}
          </Text>
          <Text color="textSecondary">{item.description}</Text>
          <Text style={styles.language}>{item.language}</Text>
        </View>
      </View>

      <RepositoryStats
        stargazersCount={item.stargazersCount}
        forksCount={item.forksCount}
        reviewCount={item.reviewCount}
        ratingAverage={item.ratingAverage}
      />
      {showGIthubButton && item.url && (
        <Pressable style={styles.button} onPress={() => Linking.openURL(item.url)}>
          <Text fontWeight="bold" fontSize="subheading" style={{ color: '#ffffff' }}>
            Open in GitHub
          </Text>
        </Pressable>
      )}
    </View>
  )
}

export default RepositoryItem
