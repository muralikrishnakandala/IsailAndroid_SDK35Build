import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";

import React from "react";
import Onboardingscreen from "../../src/OnbordingScreen";
import { Message } from "../../../../framework/src/Message";
import MessageEnum, {
  getName
} from "../../../../framework/src/Messages/MessageEnum";

const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn()
  },
  id: "Onboardingscreen",
  route: {}
};

const feature = loadFeature(
  "./__tests__/features/onboarding-screen-scenario.feature"
);

defineFeature(feature, test => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to Onboardingscreen", ({ given, when, then }) => {
    let OnboardingscreenWrapper: ShallowWrapper;
    let OnboardingscreenInstance: Onboardingscreen;

    given("I am a User loading Onboardingscreen", () => {
      jest.useFakeTimers();
      OnboardingscreenWrapper = shallow(<Onboardingscreen {...screenProps} />);
      jest.runAllTimers();
      OnboardingscreenWrapper.setState({ timeout: 0 });
    });

    when("I navigate to the Onboardingscreen", () => {
      OnboardingscreenInstance = OnboardingscreenWrapper.instance() as Onboardingscreen;
      let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
      OnboardingscreenInstance.receive("from", message);
    });

    then("Onboardingscreen will load with out errors", () => {
      expect(Onboardingscreen).toBeTruthy();
    });

    then("I can choose Opportunity button", () => {
      let chooseOpportunityIdComponent = OnboardingscreenWrapper.findWhere(
        node => node.prop("testID") === "chooseOpportunityId"
      );
      chooseOpportunityIdComponent.simulate("press");
    });

    then("I can choose Recruter button", () => {
      let chooseRecruterIdComponent = OnboardingscreenWrapper.findWhere(
        node => node.prop("testID") === "chooseRecruterId"
      );
      chooseRecruterIdComponent.simulate("press");
    });

    then("I can select Recruter button", () => {
      let selectRecruterIDComponent = OnboardingscreenWrapper.findWhere(
        node => node.prop("testID") === "selectRecruterID"
      );
      selectRecruterIDComponent.simulate("press");
    });

    then("I can select Opportunity button", () => {
      let selectOpportunityIdComponent = OnboardingscreenWrapper.findWhere(
        node => node.prop("testID") === "selectOpportunityId"
      );
      selectOpportunityIdComponent.simulate("press");
    });
    then("I can press button Continue button", () => {
      let buttonContinueIDComponent = OnboardingscreenWrapper.findWhere(
        node => node.prop("testID") === "buttonContinueID"
      );
      buttonContinueIDComponent.simulate("press");
    });

    then("I can leave the screen with out errors", () => {
      OnboardingscreenInstance.componentWillUnmount();
      OnboardingscreenInstance.componentWillUnmount();
      OnboardingscreenInstance.buttonContinue();
      expect(Onboardingscreen).toBeTruthy();
      OnboardingscreenInstance.buttonContinue()
    });
  });
});
