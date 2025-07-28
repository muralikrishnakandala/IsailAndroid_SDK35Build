//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, Image, ImageBackground, TouchableOpacity } from 'react-native'
// Customizable Area Start
import React from 'react';
import WelcomeAboardScreenController from '../JobSeeker/WelcomeAboardScreenController'
import * as IMG_CONST from '../assets';
import Scale from '../../../../components/src/Scale';
// Customizable Area End
export default class WelcomeAboardScreen extends WelcomeAboardScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <SafeAreaView>
                <Image source={IMG_CONST.Centerlogo_img} style={styles.centerImg} />
            </SafeAreaView>
        )
    }

    renderLogoImage = () => {
        return (
            <View>
                <Image source={IMG_CONST.WELCOMEABORD_IMG} style={styles.welcomeImg} />
                <Text style={styles.welcomeText}>Welcome Aboard!</Text>
            </View>
        )
    }

    /* istanbul ignore next */
    renderStart = () => {
        return (
            <View>
                <TouchableOpacity style={styles.startBtn} testID='exploringID' onPress={() => {
                    this.props.navigation.reset({
                        index: 0,
                        routes: [{ name: 'BottomTabNavigatorScreen' }],
                    })
                }}>
                    <View style={styles.startView}>
                        <Text style={styles.startText}>Start Exploring</Text>
                        <View style={styles.arrowView}>
                            <Image source={IMG_CONST.ARROW_IMG} style={styles.arrowImg} />
                        </View>
                    </View>
                </TouchableOpacity>
            </View>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHead()}
                {this.renderLogoImage()}
                {this.renderStart()}
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    container: {
        flex: 1
    },
    centerImg: {
        height: Scale(32),
        width: Scale(70),
        tintColor: 'black',
        alignSelf: 'center',
        marginTop: Scale(15)
    },
    welcomeImg: {
        height: Scale(342),
        width: Scale(342),
        alignSelf: 'center',
        marginTop: Scale(50),
        resizeMode: 'contain'
    },
    welcomeText: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(43),
        alignSelf: 'center',
        color: '#193441'
    },
    startBtn: {
        borderWidth: 1,
        height: Scale(64),
        width: Scale(342),
        alignSelf: 'center',
        backgroundColor: '#3E606F',
        borderRadius: Scale(30),
        marginTop: Scale(120),
        alignItems: 'flex-end',
    },
    startView: {
        width: Scale(240),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',

    },
    startText: {
        fontSize: Scale(18),
        fontWeight: '400',
        lineHeight: Scale(25),
        color: "#FCFFF5",
        alignSelf: 'center'
    },
    arrowView: {
        height: Scale(60),
        width: Scale(60),
        borderRadius: Scale(40),
        backgroundColor: '#FCFFF5',
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    arrowImg: {
        height: Scale(18),
        width: Scale(18)
    },

})
// Customizable Area End