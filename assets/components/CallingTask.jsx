import { View, Text } from 'react-native'
import React, { useState } from 'react'
import styles from '../../style'
import { data } from '../../data'

const CallingTask = () => {
    const [call, setCall] = useState(data);
    

    return (
        <View style={styles.callTask}>

            {
                call.map((item, index) => {

                    return (<Text key={index} style={styles.taskItems}>{item.title}</Text>)

                })
            }
        </View>
    )
}

export default CallingTask
