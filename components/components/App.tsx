import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import FunctionComponent  from './FunctionalComponent'    //importing the functional component
import ClassComponent from './ClassComponent'   //importing the class component
import CompWithProp from './CompWithProp'   //importing the prop component

export default function App() {
  return (
    <SafeAreaView>
      <View>
        <Text>Bharat</Text>
        <FunctionComponent/>
        <ClassComponent/>
        <CompWithProp name="Bharat" course="MCA" age={22}/>
        {/* for passinf the props use "" for the string and {} for numbers and booleans  */}
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})