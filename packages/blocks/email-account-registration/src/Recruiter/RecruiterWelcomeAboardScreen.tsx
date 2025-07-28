//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, Image, ImageBackground, TouchableOpacity,Platform} from 'react-native'
// Customizable Area Start
import React from 'react';
import RecruiterWelcomeAboardScreenController from '././RecruiterWelcomeAboardScreenController'
import * as IMG_CONST from '../assets';
import Scale from '../../../../components/src/Scale';
// Customizable Area End
export default class RecruiterWelcomeAboardScreen extends RecruiterWelcomeAboardScreenController {
    // Customizable Area Start
    renderRecruiterHead = () => {
        return (
            <SafeAreaView>
                <Image source={IMG_CONST.Centerlogo_img} style={styles.centerImge} />
            </SafeAreaView>
        )
    }

    renderRecruiterLogoImage = () => {
        return (
            <View>
                <Image source={IMG_CONST.RECRUITER_WELCOME_IMG} style={styles.welcomeImage} />
                <Text style={styles.welcomerecruiterText}>Welcome Aboard!</Text>
            </View>
        )
    }

    renderRecruiterStart = () => {
        return (
            <View>
                <TouchableOpacity
                    testID='recruiterOnboardStartBtn'
                    style={styles.startsBtn}
                    onPress={this.explorBtn}
                >
                    <View style={styles.startsView}>
                        <Text style={styles.startsText}>Start Exploring</Text>
                        <View style={styles.arrwView}>
                            <Image source={IMG_CONST.ARROW_IMG} style={styles.arrowImage} />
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
                {this.renderRecruiterHead()}
                {this.renderRecruiterLogoImage()}
                {this.renderRecruiterStart()}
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
    centerImge: {
        height: Scale(32),
        width: Scale(70),
        tintColor: 'black',
        alignSelf: 'center',
        marginTop: Scale(15)
    },
    welcomeImage: {
        height: Scale(342),
        width: Scale(342),
        alignSelf: 'center',
        marginTop: Scale(50)
    },
    welcomerecruiterText: {
        fontSize: Scale(32),
        fontWeight: '700',
        lineHeight: Scale(43),
        alignSelf: 'center',
        color: '#193441'
    },
    startsBtn: {
        borderWidth: 1,
        height: Scale(64),
        width: Scale(342),
        alignSelf: 'center',
        backgroundColor: '#3E606F',
        borderRadius: Scale(30),
        marginTop: Platform.OS ==="ios"? Scale(120):Scale(180),
        alignItems: 'flex-end',
    },
    startsView: {
        width: Scale(240),
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    startsText: {
        fontSize: Scale(18),
        fontWeight: '400',
        lineHeight: Scale(25),
        color: "#FCFFF5",
        alignSelf: 'center'
    },
    arrwView: {
        height: Scale(60),
        width: Scale(60),
        borderRadius: Scale(40),
        backgroundColor: '#fff',
        borderWidth: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    arrowImage: {
        height: Scale(15),
        width: Scale(15),
        tintColor: '#3E606F',
        resizeMode: 'contain',

    },

})
 // Customizable Area End