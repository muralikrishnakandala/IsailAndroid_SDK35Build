import { defineFeature, loadFeature } from "jest-cucumber";
import { shallow, ShallowWrapper } from "enzyme";

import * as helpers from "../../../../framework/src/Helpers";

import React from "react";
import Splashscreen from "../../src/Splashscreen";
import { Dimensions, ScaledSize } from "react-native";

const screenProps = {
  navigation: {
    navigate: jest.fn()
  },
  id: "Splashscreen"
};

const feature = loadFeature(
  "./__tests__/features/splashscreen-scenario.feature"
);

defineFeature(feature, test => {
  let dimensionsChangeListener: ({
    window,
    screen
  }: {
    window: ScaledSize;
    screen: ScaledSize;
  }) => void;
  beforeEach(() => {
    jest.resetModules();
    jest.doMock("react-native", () => ({ Platform: { OS: "web" } }));
    jest.spyOn(helpers, "getOS").mockImplementation(() => "web");
    jest
      .spyOn(Dimensions, "addEventListener")
      .mockImplementation((type, handler) => {
        if (type === "change") {
          dimensionsChangeListener = handler;
        }
      });
  });

  test("User navigates to Splashscreen", ({ given, when, then }) => {
    let splashscreen: ShallowWrapper;
    let instance: Splashscreen;

    given("I am a User loading Splashscreen", () => {
      jest.useFakeTimers();
      splashscreen = shallow(<Splashscreen {...screenProps} />);
      jest.runAllTimers();
      splashscreen.setState({ timeout: 2000 });
    });

    when("I navigate to the Splashscreen", () => {
      instance = splashscreen.instance() as Splashscreen;
    });

    then("Splashscreen will load with out errors", () => {
      const dimensionsChangeEvent: {
        window: ScaledSize;
        screen: ScaledSize;
      } = {
        window: { height: 812, width: 375, scale: 2, fontScale: 1 },
        screen: { height: 812, width: 375, scale: 2, fontScale: 1 }
      };

      // Trigger the dimensions change event
      dimensionsChangeListener(dimensionsChangeEvent);
      expect(Splashscreen).toBeTruthy();
    });

    then("I can leave the screen with out errors", () => {
      instance.componentWillUnmount();
      expect(Splashscreen).toBeTruthy();
    });
  });
});
