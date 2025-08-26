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
        height: scale(86),
        borderTopLeftRadius:22,
        borderTopRightRadius:22,
        paddingTop:scale(10),
        paddingHorizontal:scale(14)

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
