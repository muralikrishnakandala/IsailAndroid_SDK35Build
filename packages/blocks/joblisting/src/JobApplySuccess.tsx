//@ts-nocheck
import { Text, StyleSheet, View, SafeAreaView, Image, TouchableOpacity, Share, Alert, Dimensions, ImageBackground, ScrollView, } from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import JobApplySuccessController from './JobApplySuccessController';
const {height,width} = Dimensions.get('window')
// Customizable Area End
export default class JobApplySuccess extends JobApplySuccessController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <View style={styles.safeView}>
                <TouchableOpacity>
                    <Image source={IMG_CONST.isailLogo} style={styles.iShail} />
                </TouchableOpacity>
            </View>
        )
    }

    mainView = () => {
        return (
            <View style={{ width: "90%", alignSelf: "center", justifyContent: 'center' }}>
                <Image source={IMG_CONST.successImageMain} style={{ height: Scale(360), width: "100%" }} />
                <Text style={{ fontSize: Scale(32), fontWeight: "700", alignSelf: 'center', marginTop: Scale(10), color: '#193441' }}>Applied Successfully</Text>
            </View>
        )
    }
    
    renderApplyNowButton2 = () => {
        return (
            <TouchableOpacity style={styles.applyNowView2} testID={"btnApplyJobData"}
                onPress={() => this.props.navigation.navigate("AppliedJob")}
            >
                <Text style={styles.applyNowTxt2}>Continue</Text>
                <TouchableOpacity style={styles.shareView2} activeOpacity={0.9}
                    testID='btnShare'
                    onPress={() => this.props.navigation.navigate("AppliedJob")}
                >
                    <Image source={IMG_CONST.image_vector} />
                </TouchableOpacity>
            </TouchableOpacity>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <SafeAreaView style={{ flex: 1 }}>
                <ScrollView style={{flex:1}} showsVerticalScrollIndicator={false}>
                    <ImageBackground source={IMG_CONST.background_img} style={styles.container}>
                        {this.renderHead()}
                        {this.mainView()}
                        {this.renderApplyNowButton2()}
                    </ImageBackground>
                </ScrollView>
            </SafeAreaView>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    container: {
        height:height,
        backgroundColor: '#FFFCF7'
    },
    safeView: {
        height: Scale(100),
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: Scale(20)
    },
    hearderTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5', right: 15 },
    iShail: {
        height: Scale(32),
        width: Scale(70),
        resizeMode: 'cover'
    },
    applyNowView2: {
        height: Scale(64), width: '90%',
        marginHorizontal: Scale(20), backgroundColor: '#3E606F',
        borderRadius: Scale(40), alignItems: 'center',
        flexDirection: 'row', marginTop: Scale(100),
        justifyContent: 'space-between'
    },
    applyNowTxt2: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        marginLeft: Scale(140)
    },
    shareView2: {
        height: Scale(56),
        width: Scale(56), borderRadius: Scale(40),
        backgroundColor: '#FCFFF5', justifyContent: 'center',
        alignItems: 'center', marginRight: Scale(3)
    }
})
// Customizable Area End