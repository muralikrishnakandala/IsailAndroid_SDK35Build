//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View,
    Text,
    StyleSheet,
    TouchableOpacity, ImageBackground, Image, TextInput, Modal, ScrollView, KeyboardAvoidingView
} from "react-native";
import Scale from "../../../../components/src/Scale";
import Entypo from 'react-native-vector-icons/Entypo';
import * as IMG_CONST from "../assets";

// Customizable Area End

import JobseekerChangePasswordController, {
    Props,
} from "./JobseekerChangePasswordController";

export default class JobseekerChangePassword extends JobseekerChangePasswordController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    renderHeader = () => {
        return (
            <View style={styles.HeaderStyle}>
                <ImageBackground source={IMG_CONST.backgroundHeader} style={styles.headerImg} >
                    <View style={styles.editcvheaderstyle}>
                        <TouchableOpacity testID='backButton' onPress={() => this.props.navigation.goBack()} style={{ width: "20%" }}>
                            <Image source={IMG_CONST.BackButton_img} style={styles.headerbackarrow} />
                        </TouchableOpacity>
                        <View style={{ width: "60%", alignItems: "center", alignContent: "center" }}>
                            <Image source={IMG_CONST.Centerlogo_img} style={styles.editcvheadercenterlogo} />
                        </View>
                        <View style={{ width: "20%" }}>
                            <Text></Text>
                        </View>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    informationView = () => {
        const { newPasswordError, currentPassError, confirmPasswordError } = this.state
        return (
            <View style={{ width: "90%", alignSelf: 'center', top: Scale(30) }}>
                <Text style={{ fontSize: Scale(24), fontWeight: '700', color: '#193441' }}>Change Password</Text>
                <Text style={{ marginTop: Scale(15), fontSize: 12, fontWeight: '400', color: "#193441" }}>You’ll be logged out of all sessions except this one to protect your account if anyone is trying to gain access.{"\n"}{"\n"}
                    Your password must be at least eight characters, and should include a combination of numbers, uppercase, lowercase, and special characters(!@#$%).</Text>

                <View style={{ marginTop: Scale(10), }}>
                    <View style={styles.formMain} >
                        <Text style={{ fontSize: Scale(16), fontWeight: '600', color: "#193441", }}>Current password</Text>
                        <View style={styles.formSecondView} >
                            <TextInput
                                testID={"txtInputCurrentPassword"}
                                value={this.state.currentPassword}
                                style={[styles.input, { borderColor: "#193441" }]}
                                onChangeText={(text) => this.setState({ currentPassword: text })}
                                placeholder='Enter your password'
                                autoCapitalize='none'
                                placeholderTextColor={'#193441'}
                            />
                        </View>
                        {currentPassError !== "" && <Text style={styles.vailidemailText}>{currentPassError}</Text>}
                    </View>

                    <View style={styles.formMain}>
                        <Text style={{ color: "#193441", fontSize: Scale(16), fontWeight: '600' }}>New password</Text>
                        <View style={styles.formSecondView}>
                            <TextInput
                                testID={"txtInputNewPassword"}
                                style={[styles.input, { borderColor: "#193441" }]}
                                onChangeText={(text) => this.setState({ newPassword: text })}
                                // value={this.state.newPassword}
                                autoCapitalize='none'
                                placeholder='Enter new password'
                                placeholderTextColor={'#193441'}
                            />
                        </View>
                        {newPasswordError !== "" && <Text style={styles.vailidemailText}>{newPasswordError}</Text>}
                    </View>

                    <View style={styles.formMain}>
                        <Text style={{ color: "#193441", fontSize: Scale(16), fontWeight: '600' }}>Confirm new password</Text>
                        <View style={styles.formSecondView}>
                            <TextInput
                                testID={"txtInputConfirmNewPassword"}
                                style={[styles.input, { borderColor: "#193441" }]}
                                value={this.state.confirmNewPassword}
                                onChangeText={(text) => this.setState({ confirmNewPassword: text })}
                                autoCapitalize='none'
                                placeholder='Retype new password'
                                placeholderTextColor={'#193441'}
                            />
                        </View>
                        {confirmPasswordError !== "" && <Text style={styles.vailidemailText}>{confirmPasswordError}</Text>}
                    </View>
                </View>
            </View>

        )
    }

    changePassword = () => {
        return (
            <View style={{ height: Scale(200), }} >
                <TouchableOpacity style={styles.applyNowView} testID={"btnSave"}
                    onPress={() => { this.channgePasswordApiJobSeeker() }}>
                    <Text style={styles.saveTxt}>Change Password</Text>
                </TouchableOpacity>
            </View>
        )
    }

    popUpModel = () => {
        return (
            <Modal
                testID='modalChooseSelctPhoto'
                animationType="fade"
                transparent={true}
                visible={this.state.modalVisible}
                onRequestClose={() => {
                    this.setState({ modalVisible: false });
                }}
            >
                <View style={{ flex: 1, backgroundColor: "#00000060", justifyContent: "center", alignItems: "center" }}>
                    <View style={{ width: Scale(320), height: Scale(150), backgroundColor: "#fff", borderRadius: Scale(15), justifyContent: "space-around", alignItems: "center" }}>
                        <View>
                            <Image source={IMG_CONST.passwordChanged} style={{ width: 50, height: 50, alignSelf: 'center', marginBottom: Scale(15) }} />
                            <Text style={{ fontSize: 14, fontWeight: '600' }}>Password changed successfully</Text>
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <View style={styles.SafeAreaView}>
                    <ImageBackground source={IMG_CONST.backgroundImg} resizeMode="cover" style={styles.backgroundCss}>
                        {this.renderHeader()}
                        <KeyboardAvoidingView
                            style={styles.keyboardContainer}
                            behavior={this.isPlatformiOS() ? 'padding' : undefined}
                            keyboardVerticalOffset={this.isPlatformiOS() ? 5 : 0}
                        >
                            <ScrollView showsVerticalScrollIndicator={false}>
                                {this.informationView()}
                                {this.changePassword()}
                                {this.popUpModel()}
                            </ScrollView>
                        </KeyboardAvoidingView>
                    </ImageBackground>
                </View>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    keyboardContainer: { flex: 1 },
    saveTxt: {
        color: '#FCFFF5',
        fontSize: Scale(18),
        alignSelf: 'center'
    },
    applyNowView: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#3E606F', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(70),
        top: Scale(30)
    },
    vailidemailText: {
        fontSize: Scale(12),
        color: 'red',
        marginTop: Scale(9)
    },
    SafeAreaView: { flex: 1 },
    backgroundCss: { flex: 1 },
    renderHeaderMain: { justifyContent: 'center' },
    backgroundHeaderCss: { height: Scale(154), width: '100%' },
    iSailImage: { height: Scale(32), width: Scale(70), alignSelf: 'center', zIndex: 999, position: 'absolute', top: Scale(45) },
    formMain: { marginTop: Scale(20) },
    formSecondView: { marginTop: Scale(10) },
    input: {
        height: 30,
        padding: 5,
        borderBottomWidth: 1, fontSize: 12.5
    },
    HeaderStyle: { marginBottom: Scale(-25) },
    headerImg: {
        height: Scale(150),
        width: "100%",
        borderBottomLeftRadius: Scale(24),
        borderBottomRightRadius: Scale(24),
        justifyContent: "center",
        paddingTop: Scale(60),
    },
    editcvheaderstyle: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: Scale(-30),
        marginHorizontal: Scale(20),
        paddingHorizontal: Scale(14),
        borderBottomLeftRadius: Scale(24),
        borderBottomRightRadius: Scale(24),
    },
    headerbackarrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    editcvheadercenterlogo: {
        height: Scale(32),
        width: Scale(70)
    },

})
// Customizable Area End