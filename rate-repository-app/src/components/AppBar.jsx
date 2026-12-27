import { View, StyleSheet, ScrollView, Platform, Pressable } from 'react-native'
import Constants from 'expo-constants'
import theme from '../../theme'
import Text from './Text'
import { Link } from 'react-router-native'
import { useApolloClient, useQuery } from '@apollo/client/react'
import { GET_CURRENT_USER } from '../graphql/queries'
import useAuthStorage from '../hooks/useAuthStorage'

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight,
    backgroundColor: theme.colors.textPrimary,
  },
  text: { color: '#ffffff', paddingHorizontal: 15, paddingVertical: 20 },
})

const AppBar = () => {
  const authStorage = useAuthStorage()
  const apolloClient = useApolloClient()

  const { data } = useQuery(GET_CURRENT_USER, { fetchPolicy: 'cache-and-network' })

  const currentUser = data?.me

  const handleSignOut = async () => {
    await authStorage.removeAccessToken()
    await apolloClient.resetStore()
  }

  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <Link to="/">
          <Text style={styles.text} fontSize="subheading" fontWeight="bold">
            Repositories
          </Text>
        </Link>
        {currentUser && (
          <Link to="review">
            <Text style={styles.text} fontSize="subheading" fontWeight="bold">
              Create a review
            </Text>
          </Link>
        )}
        {currentUser ? (
          <Pressable onPress={handleSignOut}>
            <Text style={styles.text} fontSize="subheading" fontWeight="bold">
              Sign out
            </Text>
          </Pressable>
        ) : (
          <Link to="/sign-in">
            <Text style={styles.text} fontSize="subheading" fontWeight="bold">
              Sign in
            </Text>
          </Link>
        )}
        {!currentUser && (
          <Link to="/sign-up">
            <Text style={styles.text} fontSize="subheading" fontWeight="bold">
              Sign up
            </Text>
          </Link>
        )}
      </ScrollView>
    </View>
  )
}

export default AppBar
