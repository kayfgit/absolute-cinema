import { fetchMovieDetails } from '@/services/api'
import useFetch from '@/services/useFetch'
import { useLocalSearchParams, useRouter } from 'expo-router'
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
//@ts-ignore
import arrow from '../../assets/icons/arrow.png'
import { useFavorites } from '@/stores/useFavorites'

interface MovieInfoProps {
  label: string,
  value?: string | number | null
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className='flex-col items-start justify-center mt-5'>
    <Text className='text-white font-normal text-sm'>
      {label}
    </Text>
    <Text className='text-white font-bold text-sm mt-2'>
      {value || 'N/A'}
    </Text>
  </View>
)


const MovieDetails = () => {
  const { id } = useLocalSearchParams()
  const router = useRouter()
  const addFavorite = useFavorites((s) => s.addFavorite)

  const { data: movie, loading } = useFetch(() => fetchMovieDetails(id as string))
  return (
    <SafeAreaView className='bg-black flex-1' edges={['bottom']}>
      <ScrollView contentContainerStyle={{
        paddingBottom: 80
      }}>

        <View>
          <Image source={{ uri: `https://image.tmdb.org/t/p/w500${movie?.poster_path}` }} className='w-full h-[550px]' resizeMode='stretch' />
        </View>
        <View className='flex-col items-start justify-center mt-5 px-5'>
          <Text className='text-white font-bold text-xl'>{movie?.title}</Text>
          <View className='flex-row items-center gap-x-1 mt-2'>
            <Text className='text-slate-300 text-sm'>
              {movie?.release_date?.split('-')[0]}
            </Text>
            <Text className='text-slate-300 text-sm'>
              {movie?.runtime}m
            </Text>
          </View>
          <View className=' flex-row justify-between w-full items-center'>
            <View className='flex-row text-center bg-[#fed030] items-center px-2 py-1 rounded-lg gap-x-1 mt-2'>
              <Text className='size-6 '>
                ⭐
              </Text>
              <Text className='text-zinc-800 font-bold text-sm'>
                {Math.round(movie?.vote_average ?? 0)}/10
              </Text>
              <Text className='text-zinc-800 text-sm'>
                ({movie?.vote_count} votes)
              </Text>
            </View>

            <TouchableOpacity onPress={() => addFavorite(movie)} className='bg-[#fed030] px-6 py-2 rounded-xl'>
              <Text className='text-black font-bold text-xl'>
                Save
              </Text>
            </TouchableOpacity>
          </View>

          <MovieInfo label='Overview' value={movie?.overview} />

          <MovieInfo label='Genres' value={movie?.genres?.map((g) => g.name).join(' - ' || 'N/A')} />

          <View className='flex flex-row justify-between w-1/2'>
            <MovieInfo label='Budget' value={`$${movie?.budget / 1_000_000} million`} />
            <MovieInfo label='Revenue' value={`$${Math.round(movie?.revenue) / 1_000_000}`} />
          </View>

          <MovieInfo label='Production Companies' value={movie?.production_companies.map((c) => c.name).join(' - ') || 'N/A'} />

        </View>

      </ScrollView>

      <TouchableOpacity className='mx-5 bg-[#fed030] rounded-lg py-3.5 flex flex-row items-center justify-center z-50' onPress={() => router.push('/')}>
        <Image source={arrow} className='size-5 mr-1 mt-0.5 rotate-180 mb-1' tintColor='#000' />
        <Text className='text-black font-semibold text-base'>Go back</Text>
      </TouchableOpacity>

    </SafeAreaView>
  )
}

export default MovieDetails
