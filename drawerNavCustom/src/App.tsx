// npm install @react-navigation/drawer
// npm install react-native-gesture-handler react-native-reanimated react-native-worklets
// Add this to babel.config.js : 
// plugins: [
//       ...
//       'react-native-worklets/plugin',
//     ],
//npm install @react-navigation/native @react-navigation/native-stack
//npm install react-native-screens react-native-safe-area-context
// npm install @react-navigation/stack
//npm install react-native-gesture-handler @react-native-masked-view/masked-view
import { View, Text } from 'react-native'
import React from 'react'
import DrawerNavigator from './DrawerNavigator/DrawerNavigator'

const App = () => {
  return (
    <DrawerNavigator/>
  )
}

export default App