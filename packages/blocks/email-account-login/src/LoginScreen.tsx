import { Text, StyleSheet, View, SafeAreaView, Image, TouchableOpacity, ImageBackground, ScrollView, ActivityIndicator, KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import LoginScreenController from "./LoginScreenController";
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import { TextInput } from 'react-native-gesture-handler';
// Customizable Area End
export default class LoginScreen extends LoginScreenController {
    // Customizable Area Start
    renderHead = () => {
        return (
            <SafeAreaView style={styles.backView}>
                <TouchableOpacity testID='btnGoBack'
                    onPress={this.backButton}
                    style={{ width: "20%" }}
                >
                    <Image source={IMG_CONST.Backbutton_img} style={styles.backImg} />
                </TouchableOpacity>
                <View style={{ width: "60%", alignItems: "center", justifyContent: "center" }}>
                    <Image source={IMG_CONST.Centerlogo_img} style={styles.centerlogoImg} />
                </View>
                <View style={{ width: "20%" }}>
                    <Text></Text>
                </View>
            </SafeAreaView>
        )
    }
    renderLogin = () => {
        const { email, isValidEmail, passwordError } = this.state;
        return (
            <View>
                <ImageBackground testID='imageBgID'
                    source={this.props.route?.params?.type === 'oppurtunity' ? IMG_CONST.Login_img : IMG_CONST.RECRUITER_LOGIN_IMG} style={styles.loginImg} />
                <Text style={styles.loginText}>Log in</Text>
                <View style={[styles.emailidView, { borderColor: this.state.isValidEmail ? "#193441" : "#FF6A6A" }]}>
                    <Text style={styles.emailidText}>Email</Text>
                    <View style={styles.emailInputView}>
                        <TextInput style={styles.yourEmailInputs}
                            testID='txtInputEmail'
                            placeholder='Your email id'
                            placeholderTextColor={this.state.mailerror ? "#FF6A6A" : "#5E7078"}
                            autoCapitalize='none'
                            maxLength={50}
                            onChangeText={this.handlesEmailChange}
                            value={email}
                            keyboardType='email-address'
                        />
                    </View>
                </View>
                {!isValidEmail && <Text style={styles.vaildText}>{"Enter vaild email id"}</Text>}
                <View style={[styles.passwordlView, { borderColor: this.state.passwordError ? "#FF6A6A" : "#193441" }]}>
                    <Text style={styles.emailidText}>Password</Text>
                    <View style={styles.passwordInputView}>
                        <View style={styles.passInputView}>
                       
                            <TextInput style={styles.emailInputs}
                                testID='txtInputPassword'
                                placeholder='Password'
                                placeholderTextColor={this.state.creatPassworderror ? "#FF6A6A" : "#5E7078"}
                                autoCapitalize='none'
                                maxLength={40}
                                value={this.state.password}
                                secureTextEntry={this.state.isVisible}
                                onChangeText={this.handlePasswordChange}
                            />
                        </View>
                        <TouchableOpacity onPress={this.visibleButton}  >
                            <Image source={this.state.isVisible ? IMG_CONST.imgPasswordInVisible : IMG_CONST.imgPasswordVisible} style={this.state.isVisible ? styles.passwordInvisible : styles.passwordVisible} />
                        </TouchableOpacity>
                    </View>
                </View>
                {passwordError ? <Text style={styles.passText}>{passwordError}</Text> : null}
                {this.state.blankPassword ? <Text style={styles.passText}>Password should not be blank</Text> : null}
                <TouchableOpacity style={styles.forgotView}
                    testID='btnForgotPassword'
                    onPress={() => this.props.navigation.navigate("JobseekersResetPassword", { Type: this.props.route?.params?.type })} >
                    <Text style={styles.forgetText}>Forgot password?</Text>
                </TouchableOpacity>
            </View>
        )
    }

    renderRegisterLogin = () => {
        return (
            <View style={styles.continueMainView}>
                <TouchableOpacity testID='loginID'
                    style={styles.loginButton} onPress={() => this.apiLoginFunction()} >
                    {this.state.isLoading ? <ActivityIndicator size={"small"} color='#FFFCF7' />
                        : <Text style={styles.logText}>Log in</Text>}
                </TouchableOpacity>
                <View style={styles.registerTextView}>
                    <Text style={styles.dontText}>Don't have an account?</Text>
                    <TouchableOpacity testID='registerLink' onPress={() => this.signup1()} >
                        <Text style={styles.registerText}> Register</Text>
                    </TouchableOpacity>
                </View>
            </View>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (

            <View style={styles.container}>
                {this.renderHead()}
                <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={this.isPlatformiOS()? 'padding' : undefined}
                keyboardVerticalOffset={this.isPlatformiOS()? 5 : 0} 
            >
                <ScrollView showsVerticalScrollIndicator={false} >
                    {this.renderLogin()}
                    {this.renderRegisterLogin()}
                </ScrollView>
                </KeyboardAvoidingView>
            </View>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    keyboardContainer:{ flex: 1 },
    container: {
        flex: 1,
    },
    backView: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(20),
        marginHorizontal: Scale(20)
    },
    backImg: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#193441'
    },
    loginImg: {
        height: Scale(330),
        width: Scale(347),
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        alignSelf: 'center',
        marginTop: Scale(-12)
    },
    centerlogoImg: {
        height: Scale(32),
        width: Scale(70),
        tintColor: 'black'
    },
    loginText: {
        fontSize: Scale(36),
        fontWeight: '700',
        marginLeft: Scale(18),
        marginTop: Scale(-18),
        lineHeight: Scale(48),
        color: '#193441',
        fontFamily: "serif"
    },
    emailidView: {
        height: Scale(70),
        borderBottomWidth: 0.3,
        width: Scale(380),
        alignSelf: 'center',
        marginTop: Scale(36),
        borderColor: '#193441',
    },
    passwordlView: {
        height: Scale(75),
        borderBottomWidth: 0.3,
        width: Scale(380),
        alignSelf: 'center',
        marginTop: Scale(24),
        borderColor: '#193441'
    },
    emailidText: {
        fontSize: Scale(16),
        fontWeight: '600',
        lineHeight: Scale(22),
        color: '#193441',
        paddingLeft: Scale(3)
    },
    emailInputView: {
        width: Scale(300),
        paddingTop: Scale(5)
    },
    passInputView: {
        width: Scale(300),
    },
    emailInputs: {
        color: '#000',
        minHeight: Scale(48)
    },
    yourEmailInputs: {
        color: '#5E7078',
        minHeight: Scale(48)
    },
    vaildText: {
        fontSize: Scale(12),
        paddingTop: Scale(15),
        paddingLeft: Scale(20),
        color: '#FF6A6A',
    },
    passText: {
        fontSize: Scale(12),
        paddingTop: Scale(15),
        paddingLeft: Scale(20),
        color: '#FF6A6A'
    },
    passwordInputView: {
        paddingTop: Scale(8),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    passwordVisible: {
        height: Scale(32),
        width: Scale(32),
        marginRight: Scale(4),
        tintColor: "#193441",
    },
    passwordInvisible: {
        height: Scale(32),
        width: Scale(32),
        marginRight: Scale(4),
        tintColor: "#193441",
    },
    forgotView: {
        alignSelf: 'flex-end',
        padding: Scale(15),
    },
    forgetText: {
        fontSize: Scale(12),
        fontWeight: '600',
        color: '#193441',
        lineHeight: Scale(16.34),
        fontFamily: "serif",
        textDecorationLine: 'underline'
    },
    continueMainView: {
        marginBottom: Scale(30)
    },
    loginButton: {
        height: Scale(55),
        width: Scale(380),
        alignSelf: 'center',
        borderRadius: Scale(12),
        backgroundColor: "#3E606F",
        marginTop: Scale(40),
        alignItems: 'center',
        justifyContent: 'center'
    },
    logText: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    registerTextView: {
        flexDirection: 'row',
        alignSelf: 'center',
        paddingTop: Scale(10)
    },
    dontText: {
        fontSize: Scale(12),
        fontWeight: '400',
        color: '#193441',
        lineHeight: Scale(16.34)
    },
    registerText: {
        fontSize: Scale(12),
        fontWeight: '700',
        color: '#193441',
        lineHeight: Scale(16.34)
    }
})
// Customizable Area End