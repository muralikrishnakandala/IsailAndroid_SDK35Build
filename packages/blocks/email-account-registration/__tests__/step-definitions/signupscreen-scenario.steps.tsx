import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";

import SignupScreen from "../../src/JobSeeker/SignupScreen"

const navigation = require("react-navigation")

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn()
    },
    id: "email-account-registration-scenario",
    route: {}
}
const successOfflineError={
    "errors": [
        {
            "token": "Invalid token"
        }
    ]   
}
const feature = loadFeature('./__tests__/features/signupscreen-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Register Email Account', ({ given, when, then }) => {
        let emailAccountRegistrationWrapperRegistration: ShallowWrapper;
        let SignupScreenInstance: SignupScreen;

        given('I am a User attempting to Register after confirming OTP', () => {
            jest.useFakeTimers()
            emailAccountRegistrationWrapperRegistration = shallow(<SignupScreen {...screenProps} />)
            jest.useRealTimers()
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Registration Screen', () => {
            SignupScreenInstance = emailAccountRegistrationWrapperRegistration.instance() as SignupScreen
        });

        then('I can go back with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')

        });

        then('I can enter email with out errors', () => {
            let textInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputEmail');
            textInputComponent.simulate('changeText', 'asd');
        });


        then('I can enter password and hide/see it with out errors', () => {
            let textInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputPassword');
            textInputComponent.simulate('changeText', 'asd');

            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'togglePass');
            buttonComponent.simulate('press')
        });

        then('I can enter confirm password and hide/see it with out errors', () => {
            let textInputComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'txtInputConfirmPass');
            textInputComponent.simulate('changeText', 'asd');

            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'toggleConfirmPass');
            buttonComponent.simulate('press')
        });

        then('I can select continue with out errors', () => {
            const signUpApiCall: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            signUpApiCall.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                signUpApiCall.messageId,
            );
            signUpApiCall.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                { data: {} }
            );
            SignupScreenInstance.signupApiCallId = signUpApiCall.messageId;
            runEngine.sendMessage("Unit Test", signUpApiCall);

            const signUpApiCall1: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            signUpApiCall1.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                signUpApiCall1.messageId,
            );
            signUpApiCall1.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                { errors: [] }
            );
            SignupScreenInstance.signupApiCallId = signUpApiCall1.messageId;
            runEngine.sendMessage("Unit Test", signUpApiCall1);

            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            buttonComponent.simulate('press')
        });

        then('I can select Login link with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'LoginLink');
            buttonComponent.simulate('press')
        });
        then('I can select click Btn with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'termConditionId');
            buttonComponent.simulate('press')
        });
        then('I can leave the screen with out errors', () => {
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy();
            expect(SignupScreenInstance.apiCall(''))
            SignupScreenInstance.agreed()
            SignupScreenInstance.terms()
        });
    });

});
