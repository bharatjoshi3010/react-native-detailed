import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

//importing styled components
import InlineStyleComp from './components/InlineStyleComp'
import StylesheetComp from './components/StylesheetComp'

//importing Common stylesheet
import {commonStyles} from './components/CommonStyles/styles'

//importing styled components(using the styled-components package)   -> this method is not used in reactnative oftenly
import {StyledContainer, StyledCustomText} from './components/CommonStyles/styled'

export default function App() {
  return (
    <SafeAreaView>
    <View>
      <Text>App</Text>
      <InlineStyleComp/>
      <StylesheetComp/>
      <Text style={commonStyles.themedText}>Common Themed Text</Text>
    </View>
    {/* below this we are using the styled components */}
    <StyledContainer>
      <Text>Hello my name is Bharat</Text>
      <StyledCustomText color="white"> Hello here is the custom text</StyledCustomText>
      {/* here we can provide the required color to the text */}
    </StyledContainer>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({})