import { View, Text } from 'react-native'
import React from 'react'

const CompWithProp = (props) => {
    //we can pass anything with this component and it comes here as a prop object and then we can destructure it and use it
  return (
    <View>
      <Text>My name is {props.name}</Text>
      <Text>Currenty i am pursuing {props.course}</Text>
      <Text>I am {props.age} year old.</Text>
    </View>
  )
}

// const CompWithProp = ({name, course, age}) => {
//     //here we destructured it in the start so no use of props here
//   return (
//     <View>
//       <Text>My name is {name}.</Text>
//       <Text>Currenty i am pursuing {course}.</Text>
//       <Text>I am {age} year old.</Text>
//     </View>
//   )
// }

export default CompWithProp