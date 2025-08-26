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
  ActivityIndicator,
  KeyboardAvoidingView,
} from "react-native";
// Customizable Area Start
import React from "react";
import RecruiterSignupScreenController from "./RecruiterSignupScreenController";
import Scale from "../../../../components/src/Scale";
import * as IMG_CONST from "../assets";
export const configJSON = require("../config");
// Customizable Area End
export default class RecruiterSignupScreen extends RecruiterSignupScreenController {
  // Customizable Area Start
  renderHeadReruter = () => {
    return (
      <SafeAreaView style={styles.safeAreaView}>
        <View style={styles.backbuttonView}>
          <TouchableOpacity testID="btnGoBack" onPress={this.goBack} style={{ width: "20%" }}>
            <Image
              source={IMG_CONST.BackButton_img}
              style={styles.backButoon}
            />
          </TouchableOpacity>
          <View style={{ width: "60%", alignItems: "center", justifyContent: "center" }}>
          <Image
            source={IMG_CONST.Centerlogo_img}
            style={styles.centerlogoImg}
          />
            </View>
          <View style={{ width: "20%" }}>
            <Text></Text>
            </View>
         
        </View>
      </SafeAreaView>
    );
  };

  renderLoginRecruiter = () => {
    const { email, isValidEmails, passwordsError } = this.state;
    return (
      <View>
        <ImageBackground
          source={IMG_CONST.RECRUITERSIGNUP_IMG}
          style={styles.signupImg}
        />
        <Text style={styles.loginsignText}>Sign up</Text>
        <View
          style={[
            styles.emailidView,
            { borderColor: this.state.isValidEmails ? "#193441" : "#FF6A6A" },
          ]}
        >
          <Text style={styles.emailidText}>Email</Text>
          <View style={styles.emailInputView}>
            <TextInput
              style={styles.emailInput}
              testID="txtInputEmail"
              placeholder="Your email id"
              placeholderTextColor={
                this.state.mailerror ? "#FF6A6A" : "#5E7078"
              }
              autoCapitalize="none"
              onChangeText={this.handleEmailChange}
              value={email}
              maxLength={50}
              keyboardType="email-address"
            />
          </View>
        </View>
        {!isValidEmails && (
          <Text style={styles.vailidText}>{"Enter vaild email id"}</Text>
        )}
        <View
          style={[
            styles.passwordlView,
            { borderColor: this.state.passwordsError ? "#FF6A6A" : "#193441" },
          ]}
        >
          <Text style={styles.emailidText}>Create Password</Text>
          <View style={styles.passwordInputView}>
            <View style={styles.passInputView}>
              <TextInput
                style={styles.emailInput}
                testID="txtInputPassword"
                placeholder="Password"
                placeholderTextColor={
                  this.state.creatPassworderror ? "#FF6A6A" : "#5E7078"
                }
                autoCapitalize="none"
                value={this.state.password}
                maxLength={35}
                keyboardType="default"
                secureTextEntry={this.state.isVisible}
                onChangeText={this.handlePasswordChange}
              />
            </View>
            <TouchableOpacity testID="togglePass" onPress={this.passImage}>
              <Image
                source={
                  this.state.isVisible
                    ? IMG_CONST.imgPasswordInVisible
                    : IMG_CONST.imgPasswordVisible
                }
                style={
                  this.state.isVisible
                    ? styles.passwordInvisible
                    : styles.passwordVisibleImg
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        {passwordsError ? (
          <Text style={styles.mustPasstext}>{passwordsError}</Text>
        ) : null}
        <View
          style={[
            styles.confirmpasswordView,
            {
              borderColor: this.state.confirmPassworderror
                ? "#FF6A6A"
                : "#193441",
            },
          ]}
        >
          <Text style={styles.emailidText}>Confirm Password</Text>
          <View style={styles.passwordInputView}>
            <View style={styles.passInputView}>
              <TextInput
                style={styles.emailInput}
                testID="txtInputConfirmPass"
                placeholder="Password"
                placeholderTextColor={
                  this.state.confirmPassworderror ? "#FF6A6A" : "#5E7078"
                }
                autoCapitalize="none"
                value={this.state.confirmPassword}
                maxLength={35}
                keyboardType="default"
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
              onPress={this.passTogglImage}
            >
              <Image
                source={
                  this.state.visible
                    ? IMG_CONST.imgPasswordInVisible
                    : IMG_CONST.imgPasswordVisible
                }
                style={
                  this.state.visible
                    ? styles.confirmPasswordInvisible
                    : styles.confirmPasswordVisibleImg
                }
              />
            </TouchableOpacity>
          </View>
        </View>
        {this.state.confirmPassworderror && (
          <Text style={styles.passText}>*Password does not match</Text>
        )}
        <View style={styles.byMainView}>
          <TouchableOpacity
            testID="signUpAgreeBtn"
            style={styles.byViewout}
            onPress={this.agreeImage}
          >
            {this.state.agree && (
              <Image source={IMG_CONST.CLICK_IMG} style={styles.clickArrow} />
            )}
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.thisTexts}>
              {" "}
              By selecting this you agree to our{" "}
              <Text onPress={this.termCondition} style={styles.termAndCondtion}>
                {" "}
                Terms & Conditions{" "}
                <Text style={styles.thisTexts}>
                  {" "}
                  and{" "}
                  <Text
                    onPress={this.privcyPolicy}
                    style={styles.termAndCondtion}
                  >
                    Privacy Policy
                  </Text>
                </Text>
              </Text>{" "}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  renderRegisterLoginRecruiter = () => {
    return (
      <View style={styles.botomSpace}>
        <TouchableOpacity
          testID="btnContinue"
          style={[
            styles.loginButton,
            { backgroundColor: this.state.agree ? "#3E606F" : "#91AA9D80" },
          ]}
          onPress={this.apiRecruiterSignUpFunction}
        >
          {this.state.isLoading ? (
            <ActivityIndicator size={"small"} color="#FFFCF7" />
          ) : (
            <Text style={styles.logText}>Continue</Text>
          )}
        </TouchableOpacity>
        <View style={styles.registerTextView}>
          <Text style={styles.dontText}>{configJSON.alreadyAccount}</Text>
          <TouchableOpacity testID="LoginLink" onPress={this.loginLinkButton}>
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
        {this.renderHeadReruter()}
        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={this.isPlatformiOS() ? "padding" : undefined}
          keyboardVerticalOffset={this.isPlatformiOS() ? 5 : 0}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {this.renderLoginRecruiter()}
            {this.renderRegisterLoginRecruiter()}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    );
  }
  // Customizable Area End
}
// Customizable Area Start
const styles = StyleSheet.create({
  keyboardContainer: { flex: 1 },
  container: {
    flex: 1,
  },
  safeAreaView: {},
  backbuttonView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Scale(20),
  },
  backButoon: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#193441",
    resizeMode: "contain",
  },
  centerlogoImg: {
    height: Scale(32),
    width: Scale(70),
    tintColor: "black",
  },
  signupImg: {
    height: Scale(300),
    width: "100%",
    // marginTop: Scale(-5)
  },
  loginsignText: {
    fontSize: Scale(36),
    fontWeight: "700",
    marginLeft: Scale(18),
    lineHeight: Scale(48),
    color: "#193441",
    fontFamily: "serif",
  },
  emailidView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(32),
    borderColor: "#193441",
  },
  passwordlView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(24),
    borderColor: "#193441",
  },
  confirmpasswordView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(24),
    borderColor: "#193441",
  },
  emailidText: {
    fontSize: Scale(16),
    fontWeight: "600",
    lineHeight: Scale(22),
    color: "#193441",
    paddingLeft: Scale(3),
  },
  emailInputView: {
    width: Scale(300),
  },
  passInputView: {
    width: Scale(300),
  },
  emailInput: {
    fontSize: Scale(13),
    fontWeight: "400",
    minHeight: Scale(48),
  },
  vailidText: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    padding: Scale(15),
    // alignSelf:'center'
  },
  passwordInputView: {
    paddingTop: Scale(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  passwordVisibleImg: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
    tintColor: "#193441",
  },
  confirmPasswordVisibleImg: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
  },
  passwordInvisible: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
    tintColor: "#193441",
  },
  confirmPasswordInvisible: {
    height: Scale(28),
    width: Scale(28),
    resizeMode: "contain",
    marginRight: Scale(4),
  },
  mustPasstext: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    padding: Scale(12),
    alignSelf: "center",
  },
  passText: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    padding: Scale(15),
  },
  byMainView: {
    flexDirection: "row",
    alignSelf: "center",
    padding: Scale(16),
    width: Scale(395),
  },
  byViewout: {
    height: Scale(20),
    width: Scale(20),
    borderRadius: Scale(20),
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  clickArrow: {
    height: Scale(18),
    width: Scale(18),
    resizeMode: "contain",
  },
  thisTexts: {
    fontSize: Scale(12),
    marginLeft: Scale(18),
    lineHeight: Scale(16.34),
    fontWeight: "400",
    color: "#3E606FE5",
  },
  termAndCondtion: {
    color: "#193441",
    fontWeight: "600",
    fontSize: Scale(12),
    lineHeight: Scale(16.34),
  },
  botomSpace: {
    marginBottom: Scale(15),
  },
  loginButton: {
    height: Scale(48),
    width: Scale(380),
    alignSelf: "center",
    borderRadius: Scale(12),
    backgroundColor: "#3E606F",
    marginTop: Scale(40),
    alignItems: "center",
    justifyContent: "center",
  },
  logText: {
    fontSize: Scale(18),
    fontWeight: "400",
    color: "#FCFFF5",
    lineHeight: Scale(24.51),
  },
  registerTextView: {
    flexDirection: "row",
    alignSelf: "center",
    paddingTop: Scale(10),
  },
  dontText: {
    fontSize: Scale(12),
    fontWeight: "400",
    lineHeight: Scale(16.34),
    color: "#193441",
  },
  registerText: {
    fontSize: Scale(12),
    fontWeight: "700",
    lineHeight: Scale(16.34),
    color: "#193441",
    fontFamily: "serif",
  },
});
// Customizable Area End
