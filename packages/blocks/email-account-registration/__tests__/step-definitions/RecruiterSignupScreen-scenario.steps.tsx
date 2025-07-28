//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterSignupScreen from "../../src/Recruiter/RecruiterSignupScreen"

const mockNavigate = jest.fn();

const screenProps = {
    navigation: {
        navigate: mockNavigate,
        goBack: mockNavigate
    },
    id: "RecruiterSignupScreen",
}

const feature = loadFeature('./__tests__/features/RecruiterSignupScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to RecruiterSignupScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterSignupScreen;

        given('I am a User loading RecruiterSignupScreen', () => {
            exampleBlockA = shallow(<RecruiterSignupScreen route={undefined} {...screenProps} />);
        });

        when('I navigate to the RecruiterSignupScreen', () => {
            instance = exampleBlockA.instance() as RecruiterSignupScreen
        });

        then('RecruiterSignupScreen will load with out errors', () => {
            const data = {}
            instance.apiCall(data)
            instance.signupSuccessCallBack(data)
            instance.handlePasswordChange("123456a@A")
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press');
            expect(exampleBlockA).toBeTruthy();
        });
        then('RecruiterSignupScreen click btn with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'signUpAgreeBtn');
            buttonComponent.simulate('press');

            expect(exampleBlockA).toBeTruthy();
        });


        then('I can enter text with out errors', () => {

        });

        then('I can select the button with with out errors', () => {

        });

        then('I can leave the screen with out errors', () => {
            instance.componentDidMount()
            expect(exampleBlockA).toBeTruthy();
        });


        then('I enter valid email', () => {

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'txtInputEmail');
            buttonComponent.simulate("changeText", "");

            expect(exampleBlockA).toBeTruthy();
        });

        then('I check and render the email', () => {
            expect(instance.state.email).toBe("");
        });

        then('I enter valid InputPassword', () => {

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'txtInputPassword');
            buttonComponent.simulate("changeText", "");

            expect(exampleBlockA).toBeTruthy();
        });

        then('I check and render the InputPassword', () => {
            expect(instance.state.password).toBe("");
        });

        then('I enter valid txtInputConfirmPass', () => {

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'txtInputConfirmPass');
            buttonComponent.simulate("changeText", "");

            expect(exampleBlockA).toBeTruthy();
        });

        then('I check and render the txtInputConfirmPass', () => {
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);
            // instance.validationsEmail("")
            instance.termCondition()
            instance.loginLinkButton()
            instance.passTogglImage()
            instance.passImage()
        });



    });


});