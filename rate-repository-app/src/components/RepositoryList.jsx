import { FlatList, Pressable, View } from 'react-native'
import RepositoryItem from './RepositoryItem'
import useRepositories from '../hooks/useRepositories'
import { useNavigate } from 'react-router-native'
import ItemSeparator from './ItemSeparator'
import { useState } from 'react'
import { Picker } from '@react-native-picker/picker'
import { useDebounce } from 'use-debounce'
import { Searchbar } from 'react-native-paper'
import theme from '../../theme'

const sortingOptions = {
  latest: {
    orderBy: 'CREATED_AT',
    orderDirection: 'DESC',
    label: 'Latest repositories',
  },
  highest: {
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'DESC',
    label: 'Highest rated repositories',
  },
  lowest: {
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'ASC',
    label: 'Lowest rated repositories',
  },
}

export const RepositoryListContainer = ({
  repositories,
  selectedSort,
  setSelectedSort,
  setSearchKeyword,
  searchKeyword,
  onEndReached,
}) => {
  const navigate = useNavigate()

  const repositoryNodes = repositories ? repositories.edges.map((edge) => edge.node) : []

  return (
    <FlatList
      ListHeaderComponent={
        <View>
          <Searchbar
            style={{ margin: 20, backgroundColor: theme.colors.backgroundSecondary }}
            placeholder="Search repositories..."
            onChangeText={setSearchKeyword}
            value={searchKeyword}
          />

          <Picker
            style={{ marginHorizontal: 20, marginBottom: 20 }}
            selectedValue={selectedSort}
            onValueChange={setSelectedSort}
          >
            {Object.entries(sortingOptions).map(([value, option]) => (
              <Picker.Item key={value} label={option.label} value={value} />
            ))}
          </Picker>
        </View>
      }
      data={repositoryNodes}
      ItemSeparatorComponent={ItemSeparator}
      renderItem={({ item }) => (
        <Pressable onPress={() => navigate(`/repository/${item.id}`)}>
          <RepositoryItem item={item} />
        </Pressable>
      )}
      keyExtractor={(item) => item.id}
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
    />
  )
}

const RepositoryList = () => {
  const [selectedSort, setSelectedSort] = useState('latest')
  const [searchKeyword, setSearchKeyword] = useState('')
  const [debouncedSearchKeyword] = useDebounce(searchKeyword, 500)

  const { repositories, fetchMore } = useRepositories({
    ...sortingOptions[selectedSort],
    searchKeyword: debouncedSearchKeyword,
  })

  return (
    <RepositoryListContainer
      repositories={repositories}
      selectedSort={selectedSort}
      setSelectedSort={setSelectedSort}
      setSearchKeyword={setSearchKeyword}
      searchKeyword={searchKeyword}
      onEndReached={fetchMore}
    />
  )
}

export default RepositoryList
