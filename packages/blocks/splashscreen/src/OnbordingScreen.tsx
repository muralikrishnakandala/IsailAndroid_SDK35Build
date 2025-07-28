import {
  Text, StyleSheet, View, SafeAreaView, Image, TouchableOpacity
} from "react-native";
// Customizable Area Start
import React from "react";
import OnboardingScreenController from "./OnbordingScreenController";
import Scale from "../../../components/src/Scale";
import * as IMG_CONST from "./assets";
import {titleText,subTitle} from "./config.js"
// Customizable Area End

export default class OnboardingScreen extends OnboardingScreenController {
  // Customizable Area Start
  renderHead = () => {
    return (
      <SafeAreaView style={styles.safeArea} />
    );
  };
  renderjobchoose = () => {
    return (
      <View>
        <Text style={styles.chooseTest}>{titleText}</Text>
        <View style={styles.lookingView}>
          <Text style={styles.lookingText}>{subTitle}
          </Text>
        </View>
      </View>
    )
  }

  renderOpportunity = () => {
    return (
      <View style={styles.opportunityrecruitingView}>
        <TouchableOpacity
          testID="chooseOpportunityId"
          style={[
            styles.opportunityView,
            { borderColor: this.state.opportunity ? "black" : "#D9D9D9" }
          ]}
          onPress={this.chooseOpportunity}
        >
          <Image
            source={IMG_CONST.Oporitunity_img}
            style={styles.opportunitiImg}
          />
        </TouchableOpacity>
        <TouchableOpacity
          testID="chooseRecruterId"
          style={[styles.recruitingView]}
          onPress={this.chooseRecruter}
        >
          <Image
            source={IMG_CONST.Recruiting_img}
            style={styles.recruitingImg}
          />
        </TouchableOpacity>
      </View>

    );
  };

  renderRecruiter = () => {
    return (
      <View style={styles.opportunityrecruitingView}>
        <TouchableOpacity
          testID="selectRecruterID"
          style={[
            styles.recruitingView,
            { borderColor: this.state.recruiting ? "black" : "#D9D9D9" }
          ]}
          onPress={this.selectRecruter}
        >
          <Image
            source={IMG_CONST.RecruitingVisible}
            style={styles.recruitingImg1}
          />
        </TouchableOpacity>
        <TouchableOpacity
          testID="selectOpportunityId"
          style={[styles.opportunityView]}
          onPress={this.selectOpportunity}
        >
          <Image
            source={IMG_CONST.OppurtunityUnVisible}
            style={styles.opportunitiImg1}
          />
        </TouchableOpacity>
      </View>
    );
  };

  renderContinue = () => {
    return (
      <View style={styles.continueMainView}>
        <TouchableOpacity
          testID="buttonContinueID"
          style={[
            styles.continueButton]}
          onPress={this.buttonContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </View>
    );
  };
  // Customizable Area End
  render() {
    // Customizable Area Start
    return (
      <View style={styles.container}>
        {this.renderHead()}
        {this.renderjobchoose()}
        {this.state.opportunity ? this.renderOpportunity() : this.renderRecruiter()}
        {this.renderContinue()}
      </View>
    );
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff"
  },
  safeArea: {
    height: Scale(60)
  },
  lookingView: {
    height: Scale(20),
    width: Scale(200),
    alignSelf: 'center',
    paddingBottom: Scale(30)
  },
  chooseTest: {
    fontSize: Scale(28),
    fontWeight: '700',
    lineHeight: Scale(38.13),
    color: '#193441',
    alignSelf: 'center'
  },
  lookingText: {
    fontSize: Scale(12),
    fontWeight: '400',
    lineHeight: Scale(16.34),
    color: '#193441',
    alignSelf: 'center',
    paddingTop: Scale(15),
    textAlign: "center"
  },
  chhoseMainView: {
    marginTop: Scale(10)
  },
  chooseView: {
    alignItems: "center",
    justifyContent: "center"
  },
  chooseText: {
    fontSize: Scale(28),
    fontWeight: "700",
    color: "#193441",
    lineHeight: Scale(38.13)
  },
  niwJobView: {
    height: Scale(60),
    width: Scale(250),
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    padding: Scale(6)
  },
  newjobText: {
    fontSize: Scale(12),
    fontWeight: "400",
    textAlign: "center",
    lineHeight: Scale(16.34),
    color: "#193441"
  },
  opportunityrecruitingView: {
    marginTop: Scale(75),
  },
  opportunityView: {},
  opportunitiImg: {
    height: Scale(289),
    width: Scale(302),
    marginLeft: Scale(20)
  },
  opportunitiImg1: {
    height: Scale(210),
    width: Scale(200),
    marginLeft: Scale(20),
    marginTop: Scale(-45)
  },
  recruitingView: {},
  recruitingImg: {
    height: Scale(210),
    width: Scale(200),
    alignSelf: "flex-end",
    marginRight: Scale(15),
    marginTop: Scale(-70),
    resizeMode: 'contain'
  },
  recruitingImg1: {
    height: Scale(285),
    width: Scale(300),
    alignSelf: "flex-end",
    marginRight: Scale(15),
    marginTop: Scale(-5)
  },
  continueMainView: {
    alignSelf: "center",
    marginTop: Scale(60),
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: Scale(15)
  },
  continueButton: {
    borderWidth: 0.1,
    height: Scale(48),
    width: Scale(342),
    borderRadius: Scale(12),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#3E606F",
  },
  continueText: {
    fontSize: Scale(18),
    fontWeight: "400",
    color: "#FCFFF5",
    lineHeight: Scale(24.51)
  }
});
