import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'

const ScreenB = () => {

    const route = useRoute()    //to read the data coming from another screen
    const navigation = useNavigation()      //to navigate from one screen to another screen 


  return (
    <View>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>ScreenB</Text>
      <Text>The data sent by the last route is : </Text>
      {/* to extract the data coming in the routes */}
      {/* route.params -> gives the data */}

      <Text>{route.params.name}</Text>  

      <TouchableOpacity style={{backgroundColor:'red'}} onPress={()=>{
        // navigation.navigate('ScreenA')
        navigation.goBack()  //to go back

      }}>
        <Text>
            Go back 
        </Text>
        </TouchableOpacity> 
    </View>
  )
}

export default ScreenB

//more functions of navigation
//push()  --> used for making multiple instance of a screen
//navigate() --> give the screen name as perameter 
//replace()   --> if we change the screen through replace then we do not go back(like after login we do not want to go back to the login screen)
//pop()   -> similar to goback() , but we can go multiple screens back at a single click(pass the number how many screens you want to go back)