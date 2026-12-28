import { useFormik } from 'formik'
import Text from './Text'
import { View, TextInput, Pressable } from 'react-native'
import theme from '../../theme'
import * as yup from 'yup'
import useSignIn from '../hooks/useSignIn'
import { useNavigate } from 'react-router-native'
import { containerStyles } from './containerStyles'

const initialValues = {
  username: '',
  password: '',
}

const SigninSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
})

export const SignInContainer = ({ onSubmit }) => {
  const formik = useFormik({
    initialValues,
    validationSchema: SigninSchema,
    onSubmit,
  })

  return (
    <View style={containerStyles.container}>
      {formik.touched.username && formik.errors.username && (
        <Text style={{ color: theme.colors.error }}>{formik.errors.username}</Text>
      )}

      <TextInput
        style={containerStyles.input}
        placeholder="Username"
        value={formik.values.username}
        onChangeText={formik.handleChange('username')}
        onBlur={formik.handleBlur('username')}
      />

      {formik.touched.password && formik.errors.password && (
        <Text style={{ color: theme.colors.error }}>{formik.errors.password}</Text>
      )}

      <TextInput
        style={containerStyles.input}
        placeholder="Password"
        value={formik.values.password}
        onChangeText={formik.handleChange('password')}
        onBlur={formik.handleBlur('password')}
        secureTextEntry
      />

      <Pressable onPress={formik.handleSubmit} style={containerStyles.button}>
        <Text fontWeight="bold" fontSize="subheading" style={containerStyles.buttonText}>
          Sign in
        </Text>
      </Pressable>
    </View>
  )
}

const SignIn = () => {
  const [signIn] = useSignIn()
  const navigate = useNavigate()

  const onSubmit = async (values) => {
    const { username, password } = values

    try {
      const { data } = await signIn({ username, password })
      console.log('Sign in successful:', data)
      navigate('/')
    } catch (error) {
      console.error('Sign in failed:', error)
    }
  }

  return <SignInContainer onSubmit={onSubmit} />
}

export default SignIn
