//@ts-nocheck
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
// Customizable Area Start
import React from "react";
import JobseekersResetPasswordController from "./JobseekersResetPasswordController";
import Scale from "./../../../components/src/Scale";
import * as IMG_CONST from "./assets";
export const configJSON = require("./config");

// Customizable Area End
export default class JobseekersResetPassword extends JobseekersResetPasswordController {
  // Customizable Area Start
  renderResetHead = () => {
    return (
      <View style={styles.headContainer}>
        <View style={styles.backView}>
          <TouchableOpacity testID="goBackID" onPress={this.goBack} style = {{width:"20%"}}>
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

  validationEmail = (email: any) => {
    const emailPattern = configJSON.emailReg;
    return emailPattern.test(email);
  };

  handleEmailChange = (email: string) => {
    const lowerCaseEmail = email.toLowerCase();
    const isValid = this.validationEmail(lowerCaseEmail);
    this.setState({ email: lowerCaseEmail, isValidEmail: isValid });
  };

  renderResetLogin = () => {
    const { email, isValidEmail } = this.state;
    return (
      <View>
        <ImageBackground
          source={IMG_CONST.RESETPASS_IMG}
          style={styles.loginImge}
        />
        <Text style={styles.loginTexts}>Reset Password</Text>
        <View style={styles.emailIDView}>
          <Text style={styles.emailText}>Email</Text>
          <View style={styles.emailInputView}>
            <TextInput
              style={styles.emailInput}
              testID="txtInputEmail"
              placeholder="Your email id"
              placeholderTextColor="#5E7078"
              autoCapitalize="none"
              onChangeText={this.handleEmailChange}
              value={email}
              maxLength={30}
              keyboardType="email-address"
            />
          </View>
        </View>
        {!isValidEmail && (
            <Text style={styles.vailidemail}>{"Enter vaild email id"}</Text>
          )}
      </View>
    );
  };

  renderRegisterLogin = () => {
    /*istanbul ignore next*/
    return (
      <View>
        <TouchableOpacity
          style={styles.loginButton}
          onPress={this.resetPasswordFunction}
          testID="verifyID"
        >
          {this.state.isLoading ? <ActivityIndicator size={"small"} color='#FFFCF7' style={styles.VerifyIcon} /> :
            <Text style={styles.logText}>Verify</Text>
          }
        </TouchableOpacity>
      </View>
    );
  };
  // Customizable Area End
  render() {
    // Customizable Area Start
    return (
      // Customizable Area Start
      <SafeAreaView style={styles.container}>
         <KeyboardAvoidingView
                style={styles.keyboardContainer}
                behavior={this.isPlatformiOS()? 'padding' : undefined} 
                keyboardVerticalOffset={40}
            >
        <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
        {this.renderResetHead()}
          {this.renderResetLogin()}
          {this.renderRegisterLogin()}
        </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
      // Customizable Area End
    );
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  headContainer:{marginBottom:Scale(40)},
  backImge: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#193441",
    resizeMode: "contain"
  },
  VerifyIcon: {
    color: '#FCFFF5',
},
  container: {
    flex: 1
  },
  loginImge: {
    height: Scale(341),
    width: Scale(317),
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    alignSelf: "center",
    marginTop: Scale(-25)
  },
  backView: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: Scale(20),
  },
  loginTexts: {
    fontSize: Scale(36),
    fontWeight: "700",
    marginTop: Scale(13),
    marginLeft: Scale(18),
    lineHeight: Scale(48),
    color: "#193441"
  },
  centerlogoImge: {
    height: Scale(32),
    width: Scale(70),
    tintColor: "black"
  },
  emailIDView: {
    height: Scale(60),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: "center",
    marginTop: Scale(32),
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
  emailInput: {
    paddingTop: Scale(8),
    fontSize: Scale(12),
    fontWeight: "400",
    lineHeight: Scale(17),
    color: "#193441"
  },
  vailidemail: {
    fontSize: Scale(12),
    color: "#FF6A6A",
    marginTop: Scale(10),
    paddingLeft: Scale(20)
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
    marginTop: Scale(70),
    alignItems: "center",
    justifyContent: "center"
  },
  logText: {
    fontSize: Scale(18),
    fontWeight: "400",
    color: "#FCFFF5",
    lineHeight: Scale(24.51)
  }
});
// Customizable Area End
