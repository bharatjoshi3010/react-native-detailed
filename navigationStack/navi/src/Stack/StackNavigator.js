//npm install @react-navigation/native @react-navigation/native-stack
//npm install react-native-screens react-native-safe-area-context
// npm install @react-navigation/stack
//npm install react-native-gesture-handler @react-native-masked-view/masked-view

import { View, Text } from 'react-native'
import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationContainer } from '@react-navigation/native'
import ScreenA from './Screens/ScreenA'
import ScreenB from './Screens/ScreenB'

const StackNavigator = () => {

    const Stack = createStackNavigator()

  return (
    <NavigationContainer>
        <Stack.Navigator>
            <Stack.Screen 
                name='ScreenA' 
                component={ScreenA} 
                options={{title: 'Screen A' }}
                //headerShown is by default true,
                //we can customize header by headerStyle
            />
            <Stack.Screen 
                name='ScreenB' 
                component={ScreenB} 
                options={{title: 'Screen B', headerShown:true, headerStyle:{
                    backgroundColor:'blue',

                },
                headerTintColor:'pink',
                headerTitleStyle: {
                    fontSize:20,
                },
                headerBackTitleStyle:{
                    fontSize: 20
                },
                headerBackTitle:'chalo wapas'   //works on ios
            }}
                //this headerShown property remove the header from the top of the screen
            />
        </Stack.Navigator>
    </NavigationContainer>
  )
}

export default StackNavigator