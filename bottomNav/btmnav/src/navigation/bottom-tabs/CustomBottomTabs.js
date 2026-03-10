//it is for custom bottom Tab (it is more customizable)

import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'

const CustomBottomTabs = ({state, descriptors, navigation}) => {
    //here we get a array which consists all the screens which we have in our bottom tab and also we get descriptors and navigation props
  return (
    <View style={{widht:'100%', flexDirection:'row',height: 80, justifyContent:'space-evenly', backgroundColor: 'white', alignItems:'center'}}>
      {state.routes.map((tab, index)=>{
        return(
            <TouchableOpacity style={{alignItems:'center', justifyContent:'center', gap:5,
                borderTopWidth: state.index===index?2:0,  //to show border on selected tab
                borderTopColor: state.index===index?'blue':'transparent',  //to change colour of border on selected tab
                height: '100%'
            }} 
            onPress={()=>{
                navigation.navigate(tab.name)  //on pressing the tab we will navigate to that screen
            }}
            >
                <Image 
                source={tab.name=='Chat'?require('../../assets/chat.png'):tab.name=='Setting'?require('../../assets/setting.png'):require('../../assets/help.png')}
                style={{width: 24, height: 24}}
                />
                <Text style={{color:state.index===index?'blue':'gray'
                    //to change colour of selected one
                }} >{tab.name}</Text>
            </TouchableOpacity>
        )
      })}
    </View>
  )
}

export default CustomBottomTabs