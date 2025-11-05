import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        height: '100%',
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "blue"
    },
    title: {
        fontSize: 24,
        color: "white"
    },
    formStyle: {
        width: "100%",
        padding: 20,
        display:"flex",
        gap:10,
        flexDirection: 'row',
        justifyContent: "space-between",
        alignItems: "center"
    },
    task: {
        backgroundColor: "white",
        width: "75%",
        padding: 10,
        borderRadius: 5,
    },

    callTask: {
        flex: 1,
        justifyContent: "start",
        alignItems: "start",
        width: "100%",
        padding: 20
    },

    taskItems:
    {
        color: 'white',
        fontSize: 16,
        marginBottom: 5,
        backgroundColor: 'rgba(62, 133, 255, 1)',
        borderRadius: 5, padding: 10
    }

})
export default styles