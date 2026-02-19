import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'


//We can also make a useNavigation varriable to navigate b/w screens and can also give navigation as perameter 
const CustomDrawer = ({navigation}) => {
    return (
        <SafeAreaView
            style={{
                flex: 1, backgroundColor: '#539999',
                alignItems: 'center'
            }}
        >
            <Image
                source={
                    require('../../assets/user.png')
                }
                style={{
                    width: 100,
                    height: 100,
                    alignSelf: 'center',
                    marginTop: 50
                }
                }
            />
            <Text style={{ marginTop: 20 }}>{'View Profile'}</Text>

            <TouchableOpacity
                style={{
                    flexDirection: 'row',
                    width: '90%',
                    height: 50,
                    alignItems: 'center'
                }}
                onPress={()=>{
                    navigation.navigate("Settings")
                }}
            >
                <Image
                    source={require('../../assets/settings.png')}
                    style={{ width: 20, height: 20, marginRight: 20 }}
                />
                <Text>Setting</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={{
                    flexDirection: 'row',
                    width: '90%',
                    height: 50,
                    alignItems: 'center'
                }}
                onPress={()=>{
                    navigation.navigate("Home")
                }}
            >
                <Image
                    source={require('../../assets/home.png')}
                    style={{ width: 20, height: 20, marginRight: 20 }}
                />
                <Text>Home</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={{
                    flexDirection: 'row',
                    width: '90%',
                    height: 50,
                    alignItems: 'center'
                }}
                onPress={()=>{
                    navigation.navigate("Help")
                }}
            >
                <Image
                    source={require('../../assets/interrogation.png')}
                    style={{ width: 20, height: 20, marginRight: 20 }}
                />
                <Text>Help</Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={{
                    flexDirection: 'row',
                    width: '90%',
                    height: 50,
                    alignItems: 'center'
                }}
                onPress={()=>{
                    navigation.navigate("Chat")
                }}
            >
                <Image
                    source={require('../../assets/comment.png')}
                    style={{ width: 20, height: 20, marginRight: 20 }}
                />
                <Text>Chat</Text>
            </TouchableOpacity>
        </SafeAreaView>
    )
}

export default CustomDrawer