import { StyleSheet } from 'react-native'
import theme from '../../theme'

export const containerStyles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  button: {
    backgroundColor: theme.colors.primary,
    padding: 12,
    alignItems: 'center',
    borderRadius: 6,
  },
  buttonText: {
    color: '#ffffff',
  },
  input: {
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#000000',
    borderRadius: 6,
    marginBottom: 14,
    padding: 10,
  },
})
