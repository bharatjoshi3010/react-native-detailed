import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const data = [
  'small text',
  'medium text length',
  'short',
  'very very long text',
  'demo text',
]

export default function App() {
  return (

    //for understanding the divison of screen using flex box
    // <SafeAreaView style={styles.mainParent}>
    //   <View style={styles.firstKid}>
    //     <View style={styles.firstkidsfirstKid}>

    //     </View>
    //   </View>
    //   <View style={styles.secondKid}>
    //     <View style={styles.secondkidsfirstKid}>

    //     </View>
    //   </View>
    // </SafeAreaView>

    <View style={{flex:1}}>
      {/* in this block we read --> justifyContent, alignItems, alignSelf, flexWrap, flexDirection*/}
      {/* 
      flexDirection -> by default column and runs top to bottom 
      justifyContent -> align Child components(aligns the item respective to the direction, like if we are in flexDirection-row then it helps to align in row)
      alignItems -> align Child components(aligns the item respective to the opposite-direction, like if we are in flexDirection-row then it helps to align in coloumn)
      alignSelf -> align self(also work in opposite direction of flex-direction, align the component itself)
      flex-wrap -> child align
      */}
      <View style={{flex:1,flexDirection:"row", justifyContent:'center', alignItems:'center'}}>
        <View style={{width:100,height:100, backgroundColor:'green'}}></View>
        <View style={{width:100,height:100, backgroundColor:'pink'}}></View>
        <View style={{width:100,height:100, backgroundColor:'blue'}}></View>
      </View>
      <View  
        style={{
          flexWrap:'wrap', 
          // this flex wrap helps to wrap the no. of items which can easily fit in a row
          flexDirection:'row',
          backgroundColor: 'red',
        }}
      >
        {data.map(item => {
          return(
            <View style={{backgroundColor: 'orange', padding: 10, margin:10}}>
              <Text>{item}</Text>
            </View>
          )
        })}

      </View>
    </View>

  )
}

const styles = StyleSheet.create({
  //flex makes the screen responsive, like if we open our app in big screen then it also reserve the 50%(as given by us) for the flex
  mainParent:{
    flex: 1,    //helps to cover the whole screen, we give value max 1, and min 0, if we give  value 0.5v then it covers half screen (usualy we give it to parent element)
    backgroundColor:'red'
  },
  firstKid:{ 
    flex:0.5,  //covers half of his parent element
    backgroundColor:'green'
  },
  firstkidsfirstKid:{ 
    flex:0.3,  //covers 30% of his parent element
    backgroundColor:'pink'
  },
  secondKid:{
    flex:0.2,  //cover 20% of the parent
    backgroundColor:'blue'
  },
  secondkidsfirstKid:{
    flex:0.5,    //covers 50 % of the parent
    backgroundColor:'grey',
  }
})