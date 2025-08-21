import Ionicons from '@expo/vector-icons/Ionicons'
import { View, TextInput } from 'react-native'

interface Props {
  placeholder: string
  onPress?: () => void
  onChangeText: (text: string) => void
  value: string
}

const SearchBar = ({ onPress, placeholder, onChangeText, value }: Props) => {
  return (
    <View className='flex-row items-center bg-[#fed030] rounded-full px-5 py-2'>
      <Ionicons name='search' size={20} color='black' />
      <TextInput
        onPress={onPress}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        placeholderTextColor='#000'
        className='w-full'
      >
      </TextInput>
    </View>
  )
}

export default SearchBar
