import { FlatList, View, Pressable } from 'react-native'
import RepositoryItem from './RepositoryItem'

import useRepositories from '../hooks/useRepositories'
import { useNavigate } from 'react-router-native'
import ItemSeparator from './ItemSeparator'
import { useState } from 'react'
import { Picker } from '@react-native-picker/picker'

const sortingOptions = {
  latest: {
    orderBy: 'CREATED_AT',
    orderDirection: 'DESC',
  },
  highest: {
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'DESC',
  },
  lowest: {
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'ASC',
  },
}

export const RepositoryListContainer = ({ repositories, selectedSort, setSelectedSort }) => {
  const navigate = useNavigate()

  const repositoryNodes = repositories ? repositories.edges.map((edge) => edge.node) : []

  return (
    <>
      <Picker
        selectedValue={selectedSort}
        onValueChange={(itemValue) => setSelectedSort(itemValue)}
      >
        <Picker.Item label="Latest repositories" value="latest" />
        <Picker.Item label="Highest rated repositories" value="highest" />
        <Picker.Item label="Lowest rated repositories" value="lowest" />
      </Picker>
      <FlatList
        data={repositoryNodes}
        ItemSeparatorComponent={ItemSeparator}
        renderItem={({ item }) => (
          <Pressable onPress={() => navigate(`/repository/${item.id}`)}>
            <RepositoryItem item={item} />
          </Pressable>
        )}
        keyExtractor={(item) => item.id}
      />
    </>
  )
}

const RepositoryList = () => {
  const [selectedSort, setSelectedSort] = useState('latest')
  const { repositories } = useRepositories(sortingOptions[selectedSort])

  return (
    <RepositoryListContainer
      repositories={repositories}
      selectedSort={selectedSort}
      setSelectedSort={setSelectedSort}
    />
  )
}

export default RepositoryList
