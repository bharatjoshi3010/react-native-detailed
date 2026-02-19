import { View, Text, Settings, Image } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { NavigationContainer } from '@react-navigation/native'
import Home from './Screens/Home'
import SettingsPage from './Screens/SettingsPage'
import Chats from './Screens/Chats'
import HelpSupport from './Screens/HelpSupport'

const Drawer = createDrawerNavigator()

const DrawerNavigator = () => {

    return (
        <NavigationContainer>
            <Drawer.Navigator 
            screenOptions={{                        //not necessary if you do not want customization
                drawerActiveBackgroundColor: 'pink',    //it chnages the background color of selected option (byu default its lightBlue)
                drawerStyle: {
                    backgroundColor:'orange'   //changes the whole drawers bg color
                },
                drawerActiveTintColor: 'red'   //chages the selected options text color to this color
            }}
            >
                <Drawer.Screen name='Home' component={Home} 
                options={{                                      //this option is for customizing the option in the drawer
                    drawerIcon: ({ size, focused }) => {                 //adds icon in front of option
                        return (
                            <Image
                                style={{width: size, height: size, tintColor: focused ? 'blue' : 'white'}}
                                source={require('../asstes/home.png')}
                            />
                        )
                    },
                    drawerLabel: ({size, focused})=>{                                             //by default the drawerLabel is name of the screen but we can customize it by this property
                        return <Text style={{color:focused?'blue':'white', fontSize:size}}>Home</Text>
                    }     
                }} />
                <Drawer.Screen name='Settings' component={SettingsPage}  options={{                                      //this option is for customizing the option in the drawer
                    drawerIcon: ({ size, color }) => {                 //adds icon in front of option
                        return (
                            <Image
                                style={{width: size, height: size, tintColor: color}}
                                source={require('../asstes/settings.png')}
                            />
                        )
                    },
                    drawerLabel: ({size, color})=>{                                             //by default the drawerLabel is name of the screen but we can customize it by this property
                        return <Text style={{color:color, fontSize:size}}>Settings</Text>
                    } 
                }}/>
                <Drawer.Screen name='Chats' component={Chats}  options={{                                      //this option is for customizing the option in the drawer
                    drawerIcon: ({ size, focused }) => {                 //adds icon in front of option
                        return (
                            <Image
                                style={{width: size, height: size, tintColor: focused ? 'blue' : 'white'}}
                                source={require('../asstes/comment.png')}
                            />
                        )
                    }
                }}/>
                <Drawer.Screen name='HelpSupport' component={HelpSupport} options={{                                      //this option is for customizing the option in the drawer
                    drawerIcon: ({ size, focused }) => {                 //adds icon in front of option
                        return (
                            <Image
                                style={{width: size, height: size, tintColor: focused ? 'blue' : 'white'}}
                                source={require('../asstes/interrogation.png')}
                            />
                        )
                    }
                }}/>
            </Drawer.Navigator>

        </NavigationContainer>
    )
}

export default DrawerNavigator
