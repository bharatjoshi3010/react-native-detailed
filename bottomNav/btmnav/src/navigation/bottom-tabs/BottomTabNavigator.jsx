import { View, Text, Image } from 'react-native'
import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import { NavigationContainer } from '@react-navigation/native'
import Chat from '../../tabs/Chat'
import Setting from '../../tabs/Setting'
import HelpSupport from '../../tabs/HelpSupport'
import CustomBottomTabs from './CustomBottomTabs'

const BottomTab = createBottomTabNavigator()

const BottomTabNavigator = () => {
  return (
    <NavigationContainer>
    <BottomTab.Navigator screenOptions={{tabBarStyle:{
        height: 80,   //changes the height of bottom tab
//simliary we can give active and tint colours
    }}}
    
    //for custom bottom tab
    tabBar={props => <CustomBottomTabs {...props}/>}

    >
        {/* we are not calling home screen here because we are already calling bottom navigator in home screen so it will create a loop */}
      <BottomTab.Screen name='Chat' component={Chat} options={{
        headerShown: false,  //remove header from the screen
        tabBarIcon: ({size, color}) => {
            return(
                <Image
                    style={{width: size, height: size}}
                    source={require("../../assets/chat.png")}
                />
            )
        }
      }}/>
      <BottomTab.Screen name='Setting' component={Setting} options={{
        headerShown: false,
        tabBarIcon: ({size, color}) => {
            return(
                <Image
                    style={{width: size, height: size}}
                    source={require("../../assets/setting.png")}
                />
            )
        }
      }}/>
      <BottomTab.Screen name='HelpSupport' component={HelpSupport} options={{
        headerShown: false,
        tabBarIcon: ({size, color}) => {
            return(
                <Image
                    style={{width: size, height: size}}
                    source={require("../../assets/help.png")}
                />
            )
        }
      }}/>
    </BottomTab.Navigator>
    </NavigationContainer>
  )
}

export default BottomTabNavigator