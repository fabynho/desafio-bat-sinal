import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  form: {
        flex: 1,
        width: "auto",
        margin: 40,
    },
    message: {
        width: 'auto'
    },
    label: {
        fontWeight: "bold", 
        marginTop: 10 
    },
    input: {
        borderWidth: 1,
        borderColor: "#332F2F",
        padding: 10,
        borderRadius: 5,
        marginTop: 5,
    },
    inputError: {
        borderWidth: 2,
        borderColor: "red",
        padding: 10,
        borderRadius: 5,
        marginTop: 5,
    },
    button: {
        marginTop: 5,
        alignItems: 'center',
        width: '100%',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 32,
        borderRadius: 4,
        elevation: 3,
        backgroundColor: '#332F2F'
    },
    text: {
        fontSize: 16,
        lineHeight: 21,
        fontWeight: 'bold',
        letterSpacing: 0.25,
        color: 'white'
    }
});