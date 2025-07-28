//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";

import JobseekersResetPassword from "../../src/JobseekersResetPassword"

const navigation = require("react-navigation")

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn()
    },
    id: "JobseekersResetPassword",
}
const mockLoginResponse = {
    "meta": {
        "token": "eyJhbGciOiJIUzUxMiJ9.eyJpZCI6MTAsInR5cGUiOiJTbXNBY2NvdW50IiwiZXhwIjoxNTc2Njk1ODk4fQ.kB2_Z10LNwDmbo6B39esgM0vG9qTAG4U9uLxPBYrCX5PCro0LxQHI9acwVDnfDPsqpWYvQmoejC2EO8MFoEz7Q"
    },
    "data": {
        "attributes": {
            "activated": true
        }
    }
}
const mockLoginFailedResponse = {
    "errors": [{ "key": "Login Failed." }]
}
const feature = loadFeature('./__tests__/features/jobseeker-reset-password-scenario.feature');
const mockAPICall = (instance: any, apiCallID: string, apiData: any) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    runEngine.sendMessage("Unit Test", msgSucessRestAPI)
    return instance[apiCallID];
}
defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'ios').mockImplementationOnce(() => 'android');
    });

    test('Register Jobseekers Reset Password', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instanceReset: JobseekersResetPassword;

        given('I am a user loading JobseekersResetPassword', () => {
            exampleBlockA = shallow(<JobseekersResetPassword {...screenProps} route={undefined} />)
            instanceReset = exampleBlockA.instance() as JobseekersResetPassword
        });
        when('I click on back button', () => {
            let Component = exampleBlockA.findWhere((node) => node.prop('testID') === 'goBackID');
            Component.simulate('press')
        });

        then("I will be navigated to the Login Screen", () => {
            expect(exampleBlockA).toBeTruthy()
            expect(exampleBlockA).toMatchSnapshot()
            // expect(exampleBlockA).toHaveBeenCalledWith("Profile")
        });
    });

    test('User click on email input', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instanceReset: JobseekersResetPassword;

        given('I am a user loading JobseekersResetPassword', () => {
            exampleBlockA = shallow(<JobseekersResetPassword {...screenProps} route={undefined} />)
            instanceReset = exampleBlockA.instance() as JobseekersResetPassword
        });
        when("I enter text in the textinput", () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop("testID") === "txtInputEmail");
            textInputComponent.simulate("changeText", "");
        });

        then('I check and render the email', () => {
            expect(instanceReset.state.email).toBe("");
        
    });
});


    test('User click on the Verify button', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instanceReset: JobseekersResetPassword;

        given('I am a user loading JobseekersResetPassword', () => {
            exampleBlockA = shallow(<JobseekersResetPassword {...screenProps} route={undefined} />)
            instanceReset = exampleBlockA.instance() as JobseekersResetPassword
        });


        when('I click on Verify for render', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'verifyID');
            buttonComponent.simulate('press');
        });
        then("gmailApiCallId network request is called", () => {
            mockAPICall(instanceReset, "gmailApiCallId", mockLoginResponse);
        });

        when('I click on Verify button', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'verifyID');
            buttonComponent.simulate('press');
        });

        then("gmailApiCallId network request failed", () => {
            mockAPICall(instanceReset, "gmailApiCallId", mockLoginFailedResponse);
            const data ={}
            instanceReset.apiCall(data)
            const emailRegax = /^(?=[\w.%+-]{1,64}@[\w.-]{1,255}\.[a-zA-Z]{1,63}$)[\w.%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]+$/;
            instanceReset.validationEmail(emailRegax)
            instanceReset.renderRegisterLogin();
        });
    });

});
