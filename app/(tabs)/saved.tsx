import { View, Text, FlatList, TouchableOpacity, Touchable } from 'react-native'
import { useFavorites } from '@/stores/useFavorites'
import { SafeAreaView } from 'react-native-safe-area-context'
import MovieCard from '@/components/MovieCard'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useState } from 'react'


const Saved = () => {
  const favorites = useFavorites((s) => s.favorites)
  const [isEditing, setIsEditing] = useState(false)

  return (
    <SafeAreaView className="flex-1 bg-black">
      {favorites.length === 0 ? (
        <View className='flex-1 justify-center items-center'>
          <Text className='text-2xl text-center text-white font-bold'>No saved movies yet.</Text>
        </View>
      ) : (
        <>
          <View className='justify-between items-center flex-row px-4'>
            <Text className="text-center text-2xl text-[#fed030] font-bold mt-5 mb-3">Saved Movies</Text>
            <TouchableOpacity onPress={() => setIsEditing(!isEditing)}>
              <Ionicons name={isEditing ? "checkmark-outline" : "pencil-outline"} size={30} color='#fed030' />
            </TouchableOpacity>
          </View>

          <FlatList
            data={favorites}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={{
              justifyContent: 'flex-start',
              gap: 20,
              paddingRight: 5,
              marginBottom: 10
            }}
            className="px-5"
            scrollEnabled={true}
            renderItem={({ item }) => (
              <MovieCard
                {...item}
                editable={isEditing}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              minHeight: "100%",
              paddingBottom: 60
            }}
          />
        </>
      )}
    </SafeAreaView>
  )
}

export default Saved
