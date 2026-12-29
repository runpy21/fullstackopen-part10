import { useQuery } from '@apollo/client/react'

import { GET_REPOSITORIES } from '../graphql/queries'

const useRepositories = ({ orderBy, orderDirection, searchKeyword }) => {
  const variables = {
    orderBy,
    orderDirection,
    searchKeyword,
    first: 5,
  }
  const { data, error, loading, fetchMore } = useQuery(GET_REPOSITORIES, {
    variables,
    fetchPolicy: 'cache-and-network',
  })

  const handleFetchMore = () => {
    const canFetchMore = !loading && data?.repositories.pageInfo.hasNextPage

    if (!canFetchMore) {
      return
    }

    fetchMore({
      variables: {
        after: data.repositories.pageInfo.endCursor,
        ...variables,
      },
    })
  }

  return { repositories: data?.repositories, fetchMore: handleFetchMore, loading, error }
}

export default useRepositories
