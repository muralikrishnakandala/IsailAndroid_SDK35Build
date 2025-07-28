import { StyleSheet, Dimensions, Platform, I18nManager } from 'react-native';
import scale, { verticalScale } from '../../../../framework/src/Scale';


export default StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: "#FFFFFF",
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.53,
        shadowRadius: 13.97,

        elevation: 15,
        height: scale(60),
        borderTopLeftRadius:18,
        borderTopRightRadius:18

    },

    outerContainer: {
        flex: 1,
        marginTop: verticalScale(10),
        alignItems: "center",
    },

    tabContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        width: scale(30),
        height: scale(25),
        borderTopWidth: scale(1),
        borderTopColor: "#fff",
        borderColor:"#fff",
        backgroundColor: "red",
    },

    labelStyle: {
        fontSize: scale(6),
        color: "#fff",
        marginTop: verticalScale(1),
        textAlign: 'center'
    },
});
