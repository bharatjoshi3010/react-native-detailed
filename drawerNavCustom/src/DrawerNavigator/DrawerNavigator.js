import { View, Text } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
import Home from '../screens/Home'
import Settin from '../screens/Settin'
import Help from '../screens/Help'
import Chat from '../screens/Chat'
import CustomDrawer from './CustomDrawer/CustomDrawer'

const Drawer = createDrawerNavigator()

const DrawerNavigator = () => {
  return (
    <NavigationContainer>
        <Drawer.Navigator drawerContent={props => <CustomDrawer {...props} />}>   
            <Drawer.Screen name='Home' component={Home} />
            <Drawer.Screen name='Settings' component={Settin} />
            <Drawer.Screen name='Help' component={Help} />
            <Drawer.Screen name='Chat' component={Chat} />
        </Drawer.Navigator>
    </NavigationContainer>
  )
}

export default DrawerNavigator