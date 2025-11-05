import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './style'
import Form from './assets/components/Form'
import CallingTask from './assets/components/CallingTask'

const App = () => {
  return (
    <SafeAreaView style = {styles.container}>
      <Text style = {styles.title}>TODO - APP</Text>
      <Form/>
      <CallingTask/>
    </SafeAreaView>
  )
}



export default App


