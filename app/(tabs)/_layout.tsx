import { Tabs } from 'expo-router'
import { Text, View, Image } from 'react-native'
//@ts-ignore
import search from '../../assets/icons/search.png'
//@ts-ignore
import home from '../../assets/icons/home.png'
//@ts-ignore
import save from '../../assets/icons/save.png'
import { useSafeAreaInsets } from 'react-native-safe-area-context'

const TabIcon = ({ icon, title, focused }: any) => {
  if (focused) {
    return (
      <View
        className='flex flex-row w-full flex-1 min-w-[112px] min-h-16 mt-4 justify-center items-center rounded-full overflow-hidden bg-[#faa000]'
      >
        <Image source={icon} className="size-5" />
        <Text className='text-base text-black font-semibold ml-2'>{title}</Text>
      </View>
    )
  }
  return (
    <View className='size-full justify-center items-center mt-4 rounded-full'>
      <Image source={icon} tintColor='#000' className='size-5' />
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
        marginBottom: insets.bottom,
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
            icon={home}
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
            icon={search}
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
            icon={save}
          />
        )
      }} />
    </Tabs>
  )
}

export default _Layout
