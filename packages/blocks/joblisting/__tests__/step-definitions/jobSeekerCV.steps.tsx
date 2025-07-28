//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";
import { runEngine } from "../../../../framework/src/RunEngine";
import { Message } from "../../../../framework/src/Message";

import MessageEnum, {
  getName,
} from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import JobSeekerCV from "../../src/JobSeekerCV";

const ResponceApi = {};

const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
    addListener: jest.fn((event, callback) => {
      if (event === 'focus') {
          callback(); // Simulate focus event
      }
  })
  },
  route: {
    params: {
      candidateId: 493,
      jobId: 9
    },
  },
  id: "JobSeekerCV",
};

const feature = loadFeature(
  "./__tests__/features/JobSeekerCV-scenario.feature"
);

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to JobSeekerCV", ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: JobSeekerCV;

    given("I am a User loading JobSeekerCV", () => {
      exampleBlockA = shallow(<JobSeekerCV {...screenProps} />);
    });

    when("I navigate to the JobSeekerCV", () => {
      instance = exampleBlockA.instance() as JobSeekerCV;
    });

    then("JobSeekerCV will load with out errors", () => {
      expect(exampleBlockA).toBeTruthy();
      expect(exampleBlockA).toBeDefined();
    });

    then("candidate info is fetched with out errors", () => {
    });

    then("name will be rendered correctly", () => {
      let name = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "sectionName"
      );
    });

    then("I can go back with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnGoBack"
      );
      buttonComponent.simulate("press");
    });

    then("I can select Connect with out errors", () => {
      let buttonComponent = exampleBlockA.findWhere(
        (node) => node.prop("testID") === "btnConnect"
      );
      buttonComponent.simulate("press");
    });

    then("I can select Reject with out errors", () => {
     
    });

    then("I can select download with out errors", () => {
    
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(exampleBlockA).toBeTruthy();
    });
  });
});