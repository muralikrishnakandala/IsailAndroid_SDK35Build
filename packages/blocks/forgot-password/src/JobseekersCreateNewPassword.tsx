import React from "react";
// Customizable Area Start
import {
  Text,
  StyleSheet,
  View,
  Image,
  TouchableOpacity,
  ImageBackground,
  ScrollView,
  TextInput,
  ActivityIndicator,
  SafeAreaView,
  KeyboardAvoidingView
} from "react-native";
import JobseekersCreateNewPasswordController from "./JobseekersCreateNewPasswordController";
import Scale from "./../../../components/src/Scale";
import * as IMG_CONST from "./assets";
// Customizable Area End
export default class JobseekersCreateNewPassword extends JobseekersCreateNewPasswordController {
  // Customizable Area Start
  renderHead = () => {
    return (
      <View style={styles.safeAreaViews}>
        <View style={styles.backViews}>
          <TouchableOpacity onPress={this.backButton} style = {{width:"20%"}}>
            <Image source={IMG_CONST.BackButton_img} style={styles.backImge} />
          </TouchableOpacity>
          <View style = {{width:"60%", alignItems:"center", justifyContent:"center"}}>
          <Image
            source={IMG_CONST.Centerlogo_img}
            style={styles.centerlogoImge}
          />
          </View>
          <View style = {{width:"20%"}}>
            <Text></Text>
            </View>
        </View>
      </View>
    );
  };
  renderLogin = () => {
    return (
      <View>
        <ImageBackground
          source={IMG_CONST.RESETPASS_IMG}
          style={styles.loginImge}
        />
        <Text style={styles.loginTexT}>Reset Password</Text>
        <View style={styles.emailView}>
          <Text style={styles.emailText}>New password</Text>
          <View style={styles.emailInputView}>
            <TextInput
              style={styles.emailInput}
              testID="Enternewpassword"
              placeholder="Your new password"
              placeholderTextColor="#5E7078"
              autoCapitalize="none"
              value={this.state.NewPassword}
              onChangeText={this.handlePasswordChange}
            />
          </View>
          {this.state.newPasswordAuth ? <Text style={styles.passText}>{this.state.newPasswordAuth }</Text> : null}
        </View>
        <View style={styles.passwordlView}>
          <Text style={styles.emailText}>Confirm new password</Text>
          <View style={styles.passwordInputView}>
            <View style={styles.passInputView}>
              <TextInput
                style={styles.emailInput}
                testID="txtInputPassword"
                placeholder="Enter new password again "
                placeholderTextColor="#5E7078"
                autoCapitalize="none"
                value={this.state.ConfirmPassword}
                onChangeText={text => this.setState({ ConfirmPassword: text })}
              />
            </View>
          </View>
        </View>
        <View style={styles.passlView}>
          <Text style={styles.emailText}>Enter OTP</Text>
          <View style={styles.passwordInputView}>
            <View style={styles.passWordInputView}>
              <TextInput
                style={styles.emailInput}
                testID="emailOTP"
                placeholder="Enter otp received on email "
                placeholderTextColor="#5E7078"
                autoCapitalize="none"
                value={this.state.EmailOTP}
                keyboardType="numeric"
                maxLength={4}
                onChangeText={text => this.setState({ EmailOTP: text })}
              />
            </View>
          </View>
        </View>
      </View>
    );
  };

  renderRegisterLogin = () => {
    return (
      <View>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={this.resetNewPasswordFunction}
        >
           {this.state.isLoading1 ? <ActivityIndicator size={"small"} color='#FFFCF7' style={styles.VerifyIcon1} /> :
          <Text style={styles.logText}>Update & Save</Text>
    }
        </TouchableOpacity>
      </View>
    );
  };
  // Customizable Area End
  render() {
    // Customizable Area Start
    return (
      <SafeAreaView style={styles.container}>
        {this.renderHead()}
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={this.isPlatformiOS() ? "padding" : undefined}
          keyboardVerticalOffset={this.isPlatformiOS() ? 5 : 0}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {this.renderLogin()}
            {this.renderRegisterLogin()}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
    // Customizable Area Start
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  VerifyIcon1: {
    color: '#FCFFF5',
  },
  passText: {
    marginTop: Scale(24),
    fontSize: Scale(12),
    bottom:Scale(10),
    color: '#FF6A6A'
  },
  safeAreaViews: {
    marginBottom: Scale(16),
  },
  centerlogoImge: {
    height: Scale(32),
    width: Scale(70),
    tintColor: "black"
  },
  loginTexT: {
    fontSize: Scale(36),
    fontWeight: "700",
    marginTop: Scale(13),
    marginLeft: Scale(18),
    lineHeight: Scale(48),
    color: "#193441"
  },
  emailView: {
    height: Scale(60),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(32),
    borderColor: "#193441"
  },
  backViews: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Scale(20),
  },
  backImge: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#193441",
    resizeMode: "contain"
  },
  loginImge: {
    height: Scale(341),
    width: Scale(317),
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    alignSelf: "center",
    marginTop: Scale(-25)
  },
  passwordlView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(24),
    borderColor: "#193441"
  },
  emailText: {
    fontSize: Scale(16),
    fontWeight: "600",
    lineHeight: Scale(22),
    color: "#193441",
    paddingLeft: Scale(3)
  },
  emailInputView: {
    width: Scale(300),
    paddingTop: Scale(5)
  },
  passInputView: {
    width: Scale(300)
  },
  emailInput: {
    paddingTop: Scale(8),
    fontSize: Scale(12),
    fontWeight: "400",
    lineHeight: Scale(16.34)
  },
  passlView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(24),
    borderColor: "#193441"
  },
  passwordInputView: {
    paddingTop: Scale(8),
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  passWordInputView: {
    width: Scale(300)
  },
  passwordVisible: {
    height: Scale(32),
    width: Scale(32),
    marginRight: Scale(4)
  },
  passwordInvisible: {
    height: Scale(32),
    width: Scale(32),
    marginRight: Scale(4)
  },
  loginButton: {
    height: Scale(48),
    width: Scale(380),
    alignSelf: "center",
    borderRadius: Scale(12),
    backgroundColor: "#3E606F",
    marginTop: Scale(80),
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Scale(15)
  },
  logText: {
    fontSize: Scale(18),
    fontWeight: "400",
    color: "#FCFFF5",
    lineHeight: Scale(24.51)
  }
});
// Customizable Area End
