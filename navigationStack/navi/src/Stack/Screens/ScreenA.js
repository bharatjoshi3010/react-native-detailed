import { View, Text, Button } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native'

const ScreenA = () => {

    const navigation = useNavigation();

  return (
    <View>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Text>ScreenA</Text>
      <Button title='Go to screen B' 
      onPress={()=>{
        //navigation.navigate('screenName', dataYouWantToSentToThatScreen);
        navigation.navigate('ScreenB', {
            name:"Bharat",
            
        });     //it will take us to the screenB
      }}></Button>
    </View>
  )
}

export default ScreenA