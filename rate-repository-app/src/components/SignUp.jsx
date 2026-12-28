import { Pressable, TextInput, View } from 'react-native'
import { containerStyles } from './containerStyles'
import Text from './Text'
import { useFormik } from 'formik'
import * as yup from 'yup'
import theme from '../../theme'
import { useMutation } from '@apollo/client/react'
import { CREATE_USER } from '../graphql/mutations'
import { useNavigate } from 'react-router-native'
import useSignIn from '../hooks/useSignIn'

const initialValues = {
  username: '',
  password: '',
  passwordConfirm: '',
}

const SignupSchema = yup.object().shape({
  username: yup.string().min(5).max(30).required('Username is required'),
  password: yup.string().min(5).max(50).required('Password is required'),
  passwordConfirm: yup
    .string()
    .oneOf([yup.ref('password'), null])
    .required('Password confirm is required'),
})

const SignUp = () => {
  const navigate = useNavigate()
  const [signIn] = useSignIn()
  const [mutate] = useMutation(CREATE_USER)
  const onSubmit = async (values, { setStatus }) => {
    try {
      await mutate({
        variables: { user: { username: values.username, password: values.password } },
      })
      await signIn({ username: values.username, password: values.password })
      navigate('/')
    } catch (error) {
      setStatus(error.message)
    }
  }
  const formik = useFormik({ initialValues, validationSchema: SignupSchema, onSubmit })
  return (
    <View style={containerStyles.container}>
      {formik.status && <Text style={{ color: theme.colors.error }}>{formik.status}</Text>}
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
      {formik.touched.passwordConfirm && formik.errors.passwordConfirm && (
        <Text style={{ color: theme.colors.error }}>{formik.errors.passwordConfirm}</Text>
      )}

      <TextInput
        style={containerStyles.input}
        placeholder="Password confirmation"
        value={formik.values.passwordConfirm}
        onChangeText={formik.handleChange('passwordConfirm')}
        onBlur={formik.handleBlur('passwordConfirm')}
        secureTextEntry
      />

      <Pressable onPress={formik.handleSubmit} style={containerStyles.button}>
        <Text fontWeight="bold" fontSize="subheading" style={containerStyles.buttonText}>
          Sign up
        </Text>
      </Pressable>
    </View>
  )
}
export default SignUp
