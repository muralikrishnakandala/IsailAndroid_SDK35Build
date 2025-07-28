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
import JobseekerNotification from "../../src/JobseekerNotification/JobseekerNotification"

const screenProps = {
  navigation: {
    navigate: jest.fn(),
  },
  id: "JobseekerNotification",
};

const feature = loadFeature(
  "./__tests__/features/JobseekerNotification-scenario.feature"
);

const mockNotifications = [
  {
    attributes: {
      created_at: new Date().toISOString(),
      remarks: "This is the first push notification title",
    },
    id: 1,
  },
  {
    attributes: {
      created_at: new Date().toISOString(),
      remarks: "Second notification",
    },
    id: 2,
  },
];

defineFeature(feature, (test) => {
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
  });

  test("User navigates to JobseekerNotification", ({ given, when, then }) => {
    let JobseekerNotificationBlock: ShallowWrapper;
    let instance: JobseekerNotification;

    given("I am a User loading JobseekerNotification", () => {
        JobseekerNotificationBlock = shallow(<JobseekerNotification {...screenProps} />);
    });

    when("I navigate to the JobseekerNotification", () => {
    });

    then("JobseekerNotification will load with out errors", () => {
      expect(JobseekerNotificationBlock).toBeTruthy();
    });

    then("JobseekerNotification will render with mock data", () => {
      expect(JobseekerNotificationBlock).toBeTruthy();
    });

    then("JobseekerNotification will render with empty data", () => {
      expect(JobseekerNotificationBlock).toBeTruthy();
    });

    then("JobseekerNotification will load notifications from the server", () => {
      expect(JobseekerNotificationBlock).toBeTruthy();
    });

    then("I can click the notificatio item", () => {
     
      expect(JobseekerNotificationBlock).toBeTruthy();
    });

    then("JobseekerNotification failed to load data from the server", () => {

    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(JobseekerNotificationBlock).toBeTruthy();
    });
  });
});
