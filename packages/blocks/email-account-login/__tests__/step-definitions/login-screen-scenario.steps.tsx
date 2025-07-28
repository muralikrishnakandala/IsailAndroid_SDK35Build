//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import LoginScreen from "../../src/LoginScreen"
jest.mock('../../../../framework/src/Utilities', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn()
    }
})
jest.mock("react-native-keyboard-spacer",()=>{
    return 
})
const screenProps = {
    navigation: {
        navigate: jest.fn(),
        goBack: jest.fn()

    },
    route: { params: { type: "oppurtunity" } },
    id: "LoginScreen"
}
const screenProps2 = {
    navigation: {
        navigate: jest.fn(),
        goBack: jest.fn()

    },
    route: { params: { type: "recruiter" } },
    id: "LoginScreen"
}
const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
}
const feature = loadFeature('./__tests__/features/login-screen-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, "getOS").mockImplementationOnce(() => "iOS").mockImplementationOnce(() => "web").mockImplementationOnce(() => "android")
    });

    test('User navigates to Email Log In', ({ given, when, then }) => {
        let mobileAccountLogInWrapper: ShallowWrapper;
        let mobileAccountLogInWrapper2: ShallowWrapper;
        let instance: LoginScreen;
        let instance2: LoginScreen;

        given('I am a User attempting to Log In with a Email', () => {
            jest.useFakeTimers();
            mobileAccountLogInWrapper = shallow(<LoginScreen {...screenProps} />)
            jest.runAllTimers();
            expect(mobileAccountLogInWrapper).toBeTruthy()

            // instance = mobileAccountLogInWrapper.instance()as LoginScreen;

            // const msgValidationAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            // msgValidationAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgValidationAPI.messageId);
            // msgValidationAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
            // {
            //     "data": [
            //         {
            //             "email_validation_regexp": "^[a-zA-Z0-9.!\\#$%&‘*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$",
            //             "password_validation_regexp": "^(?=.*[A-Z])(?=.*[#!@$&*?<>',\\[\\]}{=\\-)(^%`~+.:;_])(?=.*[0-9])(?=.*[a-z]).{8,}$",
            //             "password_validation_rules": "Password should be a minimum of 8 characters long, contain both uppercase and lowercase characters, at least one digit, and one special character (!@#$&*?<>',[]}{=-)(^%`~+.:;_)."
            //         }
            //     ]
            // });
            // instance.validationApiCallId = msgValidationAPI.messageId
            // runEngine.sendMessage("Unit Test", msgValidationAPI)

        });

        when('I navigate to the Log In Screen', () => {
            instance = mobileAccountLogInWrapper.instance() as LoginScreen
            instance.setState({ isVisible: true })
        });


        then('I can select the Log In button with out errors', () => {
            let buttonComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'btnEmailLogIn');
            // buttonComponent.simulate('press')
            const data = {}
            instance.loginScreenApiCall(data)
            instance.loginSuccessCallBack(data)
            instance.loginFailureCallBack(data)
            instance.apiLoginFunction()
            instance.signup1()


        });

        then('I can select the Forgot Password button with out errors', () => {
            let buttonComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'btnForgotPassword');
            buttonComponent.simulate('press');
        });


        then('I can enter a email address with out errors', () => {
            let textInputComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'txtInputEmail');
            textInputComponent.simulate('changeText', 'hello@aol.com');
        });

        then('I can enter a password with out errors', () => {
            let textInputComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'txtInputPassword');
            textInputComponent.simulate('changeText', 'passWord1!');
        });

        then('I can slelect Register link with out errors', () => {
            let buttonComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'registerLink');
            buttonComponent.simulate('press');
        });
        then('I can slelect login link with out errors', () => {
            let buttonComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'loginID');
            buttonComponent.simulate('press');
        });
        then('I can slelect background img errors', () => {
            let buttonComponent = mobileAccountLogInWrapper.findWhere((node) => node.prop('testID') === 'imageBgID');
            // buttonComponent.simulate('press');
        });
        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount();
            expect(mobileAccountLogInWrapper).toBeTruthy();
            let message = new Message(getName(MessageEnum.RestAPIResponceMessage));
            instance.receive("from", message);
            instance.visibleButton()
            instance.apiLoginFunction()
            instance.backButton()
            instance.handlePasswordChange("")
            instance.validatePassword("")
            const emailRegax = /^(?=[\w.%+-]{1,64}@[\w.-]{1,255}\.[a-zA-Z]{1,63}$)[\w.%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]+$/;
            instance.validateEmail(emailRegax)
            instance.handlesEmailChange("")
        });

        when("nework gets called to get login and the subscription is done", () => {
            mobileAccountLogInWrapper2 = shallow(<LoginScreen {...screenProps2} />)
            instance2 = mobileAccountLogInWrapper2.instance() as LoginScreen
            mockApICall(instance, "loginApiCallId", { data: { attributes: { email: "hjhjh" } }, account: { signup_plan_taken: true }, meta: { token: "hjjhj", id: "hjjh" } }, MessageEnum.RestAPIResponceSuccessMessage);
            mockApICall(instance2, "loginApiCallId", { data: { attributes: { email: "hjhjh" } }, account: { signup_plan_taken: true }, meta: { token: "hjjhj", id: "hjjh" } }, MessageEnum.RestAPIResponceSuccessMessage);
        })
        then("i will be navigated to other screen", () => {
            expect(screenProps.navigation.navigate).toBeCalledWith("SignupScreen")
        })
        when("nework gets called to get login and the subscription is not done", () => {
            mockApICall(instance, "loginApiCallId", { data: { attributes: { email: "hjhjh" } }, account: { signup_plan_taken: false }, meta: { token: "hjjhj", id: "hjjh" } }, MessageEnum.RestAPIResponceSuccessMessage);
            mockApICall(instance2, "loginApiCallId", { data: { attributes: { email: "hjhjh" } }, account: { signup_plan_taken: false }, meta: { token: "hjjhj", id: "hjjh" } }, MessageEnum.RestAPIResponceSuccessMessage);
        })
        then("i will be navigated to other screen", () => {
            expect(screenProps.navigation.navigate).toBeCalledWith("SignupScreen")
        })

    });
});
