import {
  Text,
  StyleSheet,
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
} from "react-native";
// Customizable Area Start
import React from "react";
import SignupScreenController from "./SignupScreenController";
import Scale from "../../../../components/src/Scale";
import * as IMG_CONST from "../assets";
import { ActivityIndicator } from "react-native-paper";
export const configJSON = require("../config");
// Customizable Area End
export default class SignupScreen extends SignupScreenController {
  // Customizable Area Start
  renderHead = () => {
    return (
      <SafeAreaView style={styles.backbuttonView}>
        <TouchableOpacity
          testID="btnGoBack"
          onPress={() => this.props.navigation.goBack()}
        >
          <Image source={IMG_CONST.BackButton_img} style={styles.backButoon} />
        </TouchableOpacity>
        <Image source={IMG_CONST.Centerlogo_img} style={styles.centerlogoImg} />
      </SafeAreaView>
    );
  };

  validationEmail = (email: string) => {
    const emailPattern = configJSON.emailReg;
    return emailPattern.test(email);
  };

  handleEmailChange = (email: string) => {
    const lowerCaseEmail = email.toLowerCase();
    const isValid = this.validationEmail(lowerCaseEmail);
    this.setState({ email: lowerCaseEmail, isValidEmail: isValid });
  };

  validationPassword = (password: string) => {
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

    return pattern.test(password);
  };

  handlePasswordChange = (password: string) => {
    const isValid = this.validationPassword(password);
    this.setState({
      password,
      passwordError: isValid
        ? ""
        : "*Password must be at least 8 characters, and contain an uppercase, a lowercase, a number, a special character",
    });
  };

  renderLogin = () => {
    const { email, isValidEmail, passwordError } = this.state;

    return (
      <View>
        <ImageBackground
          source={IMG_CONST.Signup_img}
          style={styles.signupImg}
        />
        <Text style={styles.loginIDText}>Sign up</Text>
        <View
          style={[
            styles.emailViews,
            { borderColor: this.state.isValidEmail ? "#193441" : "#FF6A6A" },
          ]}
        >
          <Text style={styles.emailTexts}>Email</Text>
          <View style={styles.emailInputview}>
            <TextInput
              style={styles.emailInputs}
              testID="txtInputEmail"
              placeholder="Your email id"
              placeholderTextColor={
                this.state.mailerror ? "#FF6A6A" : "#5E7078"
              }
              autoCapitalize="none"
              onChangeText={this.handleEmailChange}
              value={email}
              maxLength={30}
              keyboardType="email-address"
            />
          </View>
        </View>
        {!isValidEmail && (
          <Text style={styles.vailidemailText}>{"Enter vaild email id"}</Text>
        )}
        <View
          style={[
            styles.passwordView,
            { borderColor: this.state.passwordError ? "#FF6A6A" : "#193441" },
          ]}
        >
          <Text style={styles.passwordText}>Create Password</Text>
          <View style={styles.passWordInputView}>
            <View style={styles.passWInputView}>
              <TextInput
                style={styles.emailInputs}
                testID="txtInputPassword"
                placeholder="Password"
                placeholderTextColor={
                  this.state.creatPassworderror ? "#FF6A6A" : "#5E7078"
                }
                autoCapitalize="none"
                value={this.state.password}
                maxLength={15}
                secureTextEntry={this.state.isVisible}
                onChangeText={this.handlePasswordChange}
              />
            </View>
            <TouchableOpacity
              testID="togglePass"
              onPress={() =>
                this.setState({ isVisible: !this.state.isVisible })
              }
            >
              <Image
                source={
                  this.state.isVisible
                    ? IMG_CONST.imgPasswordInVisible
                    : IMG_CONST.imgPasswordVisible
                }
                style={
                  this.state.isVisible
                    ? styles.passwordInvisibles
                    : styles.passwordVisibleImge
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        {passwordError ? (
          <Text style={styles.mustPassText}>{passwordError}</Text>
        ) : null}
        <View
          style={[
            styles.confirmPasswordlView,
            {
              borderColor: this.state.confirmPassworderror
                ? "#FF6A6A"
                : "#193441",
            },
          ]}
        >
          <Text style={styles.emailTexts}>Confirm Password</Text>
          <View style={styles.passWordInputView}>
            <View style={styles.passWInputView}>
              <TextInput
                style={styles.emailInputs}
                testID="txtInputConfirmPass"
                placeholder="Password"
                placeholderTextColor={
                  this.state.confirmPassworderror ? "#FF6A6A" : "#5E7078"
                }
                autoCapitalize="none"
                value={this.state.confirmPassword}
                maxLength={15}
                secureTextEntry={this.state.visible}
                onChangeText={(text: any) =>
                  this.setState({
                    confirmPassword: text,
                    confirmPassworderror: false,
                  })
                }
              />
            </View>
            <TouchableOpacity
              testID="toggleConfirmPass"
              onPress={() => this.setState({ visible: !this.state.visible })}
            >
              <Image
                source={
                  this.state.visible
                    ? IMG_CONST.imgPasswordInVisible
                    : IMG_CONST.imgPasswordVisible
                }
                style={
                  this.state.visible
                    ? styles.confirmPasswordInvisibleImg
                    : styles.confirmPasswordVisibleImage
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        {this.state.confirmPassworderror && (
          <Text style={styles.passwText}>*Password does not match</Text>
        )}

        <View style={styles.byMainView}>
          <TouchableOpacity
            style={styles.byViewOut}
            testID="termConditionId"
            onPress={this.agreed}
          >
            {this.state.agree && (
              <Image source={IMG_CONST.CLICK_IMG} style={styles.clickArrw} />
            )}
          </TouchableOpacity>
          <Text style={styles.thisText}>
            By selecting this you agree to our{" "}
            <Text onPress={this.terms} style={styles.termAndCondtn}>
              Terms & Conditions{" "}
              <Text style={styles.thisText}>
                and{" "}
                <Text onPress={this.privy} style={styles.termAndCondtn}>
                  Privacy Policy.
                </Text>
              </Text>{" "}
            </Text>
          </Text>
        </View>
      </View>
    );
  };

  renderRegisterLogin = () => {
    return (
      <View>
        <TouchableOpacity
          testID="btnContinue"
          style={[
            styles.loginIDButton,
            { backgroundColor: this.state.agree ? "#3E606F" : "#91AA9D80" },
          ]}
          onPress={() => this.apiJobseekerSignUptFunction()}
        >
          {!this.state.isLoader && (
            <Text style={styles.loginText}>Continue</Text>
          )}
          {this.state.isLoader && (
            <ActivityIndicator size={"small"} color="#FFFCF7" />
          )}
        </TouchableOpacity>
        <View style={styles.registersTextView}>
          <Text style={styles.dontText}>{configJSON.alreadyAccount}</Text>
          <TouchableOpacity testID="LoginLink" onPress={this.loginBtn}>
            <Text style={styles.registerText}> Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
    // Customizable Area End
  };
  render() {
    // Customizable Area Start
    return (
      <View style={styles.container}>
        {this.renderHead()}
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={this.isPlatformiOS() ? "padding" : undefined}
          keyboardVerticalOffset={this.isPlatformiOS() ? 5 : 0}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {this.renderLogin()}
            {this.renderRegisterLogin()}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    );
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  keyboardContainer: { flex: 1 },
  container: {
    flex: 1,
  },
  backbuttonView: {
    flexDirection: "row",
    width: Scale(220),
    alignItems: "center",
    marginLeft: Scale(15),
    justifyContent: "space-between",
    marginTop: Scale(7),
  },
  backButoon: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#193441",
  },
  centerlogoImg: {
    height: Scale(32),
    width: Scale(70),
    tintColor: "black",
  },
  signupImg: {
    height: Scale(300),
    width: "100%",
    marginTop: Scale(-10),
  },
  loginIDText: {
    fontSize: Scale(36),
    fontWeight: "700",
    marginLeft: Scale(18),
    lineHeight: Scale(48),
    color: "#193441",
    fontFamily: "serif",
  },
  emailViews: {
    height: Scale(60),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(32),
    borderColor: "#193441",
  },
  passwordView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(24),
    borderColor: "#193441",
  },
  confirmPasswordlView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(30),
    borderColor: "#193441",
  },
  emailTexts: {
    fontSize: Scale(16),
    fontWeight: "600",
    color: "#193441",
    lineHeight: Scale(21.79),
    paddingLeft: Scale(3),
  },
  passwordText: {
    fontSize: Scale(16),
    fontWeight: "600",
    color: "#193441",
    lineHeight: Scale(21.79),
    paddingLeft: Scale(3),
  },
  emailInputview: {
    width: Scale(300),
  },
  passWInputView: {
    width: Scale(300),
  },
  emailInputs: {
    fontWeight: "400",
    minHeight: Scale(48),
  },
  vailidemailText: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    paddingLeft: Scale(20),
    paddingTop: Scale(5),
  },
  passWordInputView: {
    paddingTop: Scale(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  passwordVisibleImge: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
    tintColor: "#193441",
  },
  confirmPasswordVisibleImage: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
  },
  passwordInvisibles: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
    tintColor: "#193441",
  },
  confirmPasswordInvisibleImg: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
  },
  mustPassText: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    paddingLeft: Scale(20),
    paddingTop: Scale(5),
    alignSelf: "center",
  },
  passwText: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    paddingLeft: Scale(18),
    paddingTop: Scale(5),
  },
  byMainView: {
    flexDirection: "row",
    alignSelf: "center",
    padding: Scale(16),
    width: Scale(395),
  },
  byViewOut: {
    height: Scale(20),
    width: Scale(20),
    borderRadius: Scale(20),
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  clickArrw: {
    height: Scale(18),
    width: Scale(18),
    resizeMode: "contain",
  },
  thisText: {
    fontSize: Scale(12),
    marginLeft: Scale(18),
    lineHeight: Scale(16.34),
    fontWeight: "400",
    color: "#3E606FE5",
  },
  termAndCondtn: {
    color: "#193441",
    fontWeight: "600",
    fontSize: Scale(12),
    lineHeight: Scale(16.34),
  },
  loginIDButton: {
    height: Scale(48),
    width: Scale(380),
    alignSelf: "center",
    borderRadius: Scale(12),
    marginTop: Scale(40),
    alignItems: "center",
    justifyContent: "center",
  },
  loginText: {
    fontSize: Scale(18),
    fontWeight: "400",
    color: "#FCFFF5",
    lineHeight: Scale(24.51),
  },
  registersTextView: {
    flexDirection: "row",
    alignSelf: "center",
    paddingTop: Scale(10),
    alignItems: "center",
    marginBottom: Scale(40),
  },
  dontText: {
    fontSize: Scale(12),
    fontWeight: "400",
    color: "#193441",
    lineHeight: Scale(16.34),
  },
  registerText: {
    fontSize: Scale(12),
    fontWeight: "700",
    color: "#193441",
    lineHeight: Scale(16.34),
    fontFamily: "serif",
  },
});
// Customizable Area End
