import SearchBar from "@/components/SearchBar";
import { View, SafeAreaView, Text, ScrollView, ActivityIndicator, FlatList, Image } from "react-native";
import { useRouter } from "expo-router";
import useFetch from "@/services/useFetch";
import { fetchMovies } from "@/services/api";
import MovieCard from "@/components/MovieCard";
// @ts-ignore
import senhorcinema from '../../assets/icons/martin.jpg'

export default function Index() {
  const router = useRouter()

  const {
    data: movies,
    loading: moviesLoading,
    error: moviesError
  } = useFetch(() => fetchMovies({
    query: ''
  }))

  return (
    <SafeAreaView className="flex-1 bg-black">

      <ScrollView className="flex-1 px-5" showsVerticalScrollIndicator={false} contentContainerStyle={{ minHeight: "100%", paddingBottom: 10 }}>
        <View className="w-full flex justify-center items-center mt-12">
          <Image source={senhorcinema} className="w-full h-60 mt-15 -mb-20 mx-auto z-0" />
          <Text className="text-[#fed030] text-2xl font-bold">ABSOLUTE</Text><Text className="text-white text-6xl font-bold">CINEMA</Text>
        </View>

        {moviesLoading ? (
          <ActivityIndicator size='large' color='#0000ff' className="mt-10 self-center" />
        ) : moviesError ? (
          <Text>Error: {moviesError?.message}</Text>
        ) : (
          <View className="flex-1 mt-5">
            <SearchBar
              onPress={() => router.push('/search')}
              placeholder="Search for a movie"
            />

            <>
              <Text className="text-lg text-white font-bold mt-5 mb-3">Latest Movies</Text>
              <FlatList
                data={movies}
                renderItem={({ item }) => (
                  <MovieCard
                    {...item}
                  />
                )}
                keyExtractor={(item) => item.id}
                numColumns={3}
                columnWrapperStyle={{
                  justifyContent: 'flex-start',
                  gap: 20,
                  paddingRight: 5,
                  marginBottom: 10
                }}
                className="mt-2 pb-32"
                scrollEnabled={false}
              />
            </>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  )
}
