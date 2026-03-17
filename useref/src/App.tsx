import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'

export default function App() {

  const [count, setCount] = useState(0);
  const previousRef = useRef(0);   //normal variable can't survive re-renders so we use useRef() it persists the value during re-renders
  const inputRef = useRef(null);

  //use effect runs after rendering the UI part
  //here when we click on increment the count get updated and ui renders for count, after the ui render useEffect runs and saves the count value in previousRef object's current property, next time when we click on 'increment' this value get rendered there and again useEffect runs and it get updated.
  useEffect(() => {
    previousRef.current = count;
    console.log(previousRef.current)
  }, [count]);

  console.log("rendering");

  return (
    <View style={styles.main}>
      <Text>Count : {count} </Text>
      <Text>Prev Count : {previousRef.current}</Text>
      <Text onPress={()=>setCount(count+2)}>Increment</Text>
      <TextInput ref={inputRef} style={styles.txtBox}/>
      <Button
        onPress={()=>{
          inputRef.current.focus();     //it helps to set focus on this referrence
        }}
        title='Focus Input'
      />
    </View>
  )
}

const styles = StyleSheet.create({
  main:{
    flex :1,
    alignItems : "center",
    justifyContent : 'center'
  },
  txtBox:{
    width:'90%',
    height:50,
    borderWidth:1
  }
})