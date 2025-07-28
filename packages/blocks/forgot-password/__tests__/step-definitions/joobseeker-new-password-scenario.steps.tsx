//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";

import JobseekersCreateNewPassword from "../../src/JobseekersCreateNewPassword"

const mockNavigate = jest.fn();
const screenProps = {
    navigation: {
        navigate: mockNavigate,
        goBack: mockNavigate,
    },
    route: { params: { type: 'oppotunity' } },
    id: "JobseekersCreateNewPassword",
    history: {
        push: mockNavigate
    },

    match: {},
    location: {},
}
const feature = loadFeature('./__tests__/features/joobseeker-new-password-scenario.feature');
defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Register Email Account', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobseekersCreateNewPassword;

        given('I am a User attempting to Register after confirming OTP', () => {
            exampleBlockA = shallow(<JobseekersCreateNewPassword {...screenProps} />)
            expect(exampleBlockA).toBeTruthy()
        });

        when('I navigate to the Registration Screen', () => {
            instance = exampleBlockA.instance() as JobseekersCreateNewPassword
        });

        then("I enter valid password", () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop("testID") === "Enternewpassword"
            );
            textInputComponent.simulate("changeText", "");
        });

        then('I check and render the password', () => {
            expect(instance.state.NewPassword).toBe("");
        });

        then("I enter valid new inputpassword", () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop("testID") === "txtInputPassword"
            );
            textInputComponent.simulate("changeText", "");
        });

        then('I check and new inputpassword', () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop("testID") === "txtInputPassword"
            );
            textInputComponent.simulate("changeText", "");
        });

        then("I enter valid new gmail", () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop("testID") === "emailOTP"
            );
            textInputComponent.simulate("changeText", "");
        });

        then('I check and new gmail', () => {
            expect(instance.state.EmailOTP).toBe("");
        });


        then('I can leave the screen with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);
            instance.resetNewPasswordFunction()
            instance.backButton()
            const data = {}
            instance.apiCall(data)
            const responseJson = {}
            instance.signupSuccessCallBack(responseJson)
            instance.handlePasswordChange("1234")

        });

    });

});
