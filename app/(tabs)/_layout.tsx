import { Tabs } from 'expo-router'
import { Text, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import Ionicons from '@expo/vector-icons/Ionicons'

const TabIcon = ({ icon, title, focused }: any) => {

  if (focused) {
    return (
      <View
        className='flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-6 justify-center items-center rounded-full overflow-hidden'
      >
        <Ionicons name={icon} size={20} className='mb-1' />
        <Text className='text-base text-black font-semibold ml-2'>{title}</Text>
      </View>
    )
  }
  return (
    <View className='size-full justify-center items-center mt-6 rounded-full'>
      <Ionicons name={icon} size={20} className='mb-1' />
    </View>
  )

}

const _Layout = () => {
  const insets = useSafeAreaInsets()

  return (
    <Tabs screenOptions={{
      tabBarShowLabel: false,
      tabBarItemStyle: {
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      },
      tabBarStyle: {
        backgroundColor: '#fed030',
        borderRadius: 50,
        marginHorizontal: 20,
        marginBottom: insets.bottom + 10,
        height: 50,
        position: 'absolute',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: '#fed030'
      }
    }}>
      <Tabs.Screen name='index' options={{
        headerShown: false,
        title: 'Home',
        tabBarIcon: ({ focused }) => (
          <TabIcon
            focused={focused}
            title='Home'
            icon='home-outline'
          />
        )
      }} />
      <Tabs.Screen name='search' options={{
        headerShown: false,
        title: 'Search',
        tabBarIcon: ({ focused }) => (
          <TabIcon
            focused={focused}
            title='Search'
            icon='search-outline'
          />
        )
      }} />
      <Tabs.Screen name='saved' options={{
        headerShown: false,
        title: 'Saved',
        tabBarIcon: ({ focused }) => (
          <TabIcon
            focused={focused}
            title='Saved'
            icon='bookmark-outline'
          />
        )
      }} />
    </Tabs>
  )
}

export default _Layout
