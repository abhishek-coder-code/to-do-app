import { View, Text, TextInput, Button } from 'react-native'
import React from 'react'
import styles from '../../style'

const Form = () => {
    return (
        <View style={styles.formStyle}>
            <TextInput placeholder='Enter task' style={styles.task}></TextInput>
            <Button title="Add task" color="red" />
        </View>
    )
}

export default Form;