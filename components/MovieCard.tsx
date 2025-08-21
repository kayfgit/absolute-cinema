import { Link } from 'expo-router'
import { Text, TouchableOpacity, Image } from 'react-native'
import Ionicons from '@expo/vector-icons/Ionicons'
import { useFavorites } from '@/stores/useFavorites'

type MovieCardProps = Movie & { editable?: boolean }

const MovieCard = ({ id, poster_path, title, editable }: MovieCardProps) => {
  const removeFavorite = useFavorites((s) => s.removeFavorite)

  return (
    <>

      <Link href={`/movies/${id}`} asChild >
        <TouchableOpacity className='w-[30%]'>
          <Image
            source={{
              uri: poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` :
                'https://placehold.co/600x400/1a1a1a/ffffff.png'
            }}
            className='w-full h-52 rounded-lg'
            resizeMode='cover'
          />
          <Text className='text-sm font-bold text-white mt-2' numberOfLines={1}>{title}</Text>
          {editable && (
            <TouchableOpacity
              className='absolute top-1 right-1 z-10 bg-red-600 rounded-full p-1'
              onPress={() => removeFavorite(id)}
            >
              <Ionicons name='close' size={16} color='white' />
            </TouchableOpacity>

          )}
        </TouchableOpacity>

      </Link>
    </>
  )
}

export default MovieCard
