import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function StylesheetComp() {
  return (
    <View>
      <Text style={styles.textStyled}>StylesheetComp</Text>
    </View>
  )
}

const styles = StyleSheet.create({
    textStyled:{
        color : 'pink',
        fontSize : 28,
        fontWeight : 'bold'
    }
})