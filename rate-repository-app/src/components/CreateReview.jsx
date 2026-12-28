import { Pressable, TextInput, View } from 'react-native'
import Text from './Text'
import { containerStyles } from './containerStyles'
import * as yup from 'yup'
import { useFormik } from 'formik'
import theme from '../../theme'
import { useMutation } from '@apollo/client/react'
import { CREATE_REVIEW } from '../graphql/mutations'
import { useNavigate } from 'react-router-native'

const initialValues = {
  ownerName: '',
  repositoryName: '',
  rating: '',
  review: '',
}

const CreateReviewSchema = yup.object().shape({
  ownerName: yup.string().required(`Repository owner's username is required`),
  repositoryName: yup.string().required(`Repository's name is required`),
  rating: yup
    .number()
    .min(0, 'Rating must be at least 0')
    .max(100, 'Rating must be at most 100')
    .required('Rating is required'),
  review: yup.string().optional(),
})

const CreateReview = () => {
  const navigate = useNavigate()
  const [mutate] = useMutation(CREATE_REVIEW)

  const onSubmit = async (values) => {
    try {
      const response = await mutate({
        variables: {
          review: {
            ownerName: values.ownerName,
            repositoryName: values.repositoryName,
            rating: Number(values.rating),
            text: values.review,
          },
        },
      })

      const repositoryId = response.data.createReview.repository.id

      navigate(`/repository/${repositoryId}`)
    } catch (error) {
      console.log(error)
    }
  }

  const formik = useFormik({
    initialValues,
    validationSchema: CreateReviewSchema,
    onSubmit,
  })

  return (
    <View style={containerStyles.container}>
      {formik.touched.ownerName && formik.errors.ownerName && (
        <Text style={{ color: theme.colors.error }}>{formik.errors.ownerName}</Text>
      )}

      <TextInput
        style={containerStyles.input}
        placeholder="Repository owner name"
        value={formik.values.ownerName}
        onChangeText={formik.handleChange('ownerName')}
        onBlur={formik.handleBlur('ownerName')}
      />

      {formik.touched.repositoryName && formik.errors.repositoryName && (
        <Text style={{ color: theme.colors.error }}>{formik.errors.repositoryName}</Text>
      )}

      <TextInput
        style={containerStyles.input}
        placeholder="Repository name"
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange('repositoryName')}
        onBlur={formik.handleBlur('repositoryName')}
      />

      {formik.touched.rating && formik.errors.rating && (
        <Text style={{ color: theme.colors.error }}>{formik.errors.rating}</Text>
      )}

      <TextInput
        style={containerStyles.input}
        placeholder="Rating between 0 and 100"
        value={formik.values.rating}
        onChangeText={formik.handleChange('rating')}
        onBlur={formik.handleBlur('rating')}
        keyboardType="numeric"
      />

      <TextInput
        style={containerStyles.input}
        placeholder="Review"
        value={formik.values.review}
        onChangeText={formik.handleChange('review')}
        onBlur={formik.handleBlur('review')}
        multiline
      />

      <Pressable onPress={formik.handleSubmit} style={containerStyles.button}>
        <Text fontWeight="bold" fontSize="subheading" style={containerStyles.buttonText}>
          Create a review
        </Text>
      </Pressable>
    </View>
  )
}

export default CreateReview
