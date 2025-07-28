//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import ProfileScreen from "../../src/ProfileScreen"

const screenProps = {
    navigation: {
        addListener: (eventName, callback) => {
            callback();
        },
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "ProfileScreen"
}

const responceOfAPI = {
    personalise_cv: "https://minio.b332772.stage.eastus.az.svc.builder.ai/sbucket/uploads/account_block/email_account/pdf/6/My_Cv20240202-1-271p3u.pdf"
}
const responceOfAPIEmpty = {
    personalise_cv: ""
}
const feature = loadFeature('./__tests__/features/ProfileScreen-scenario.feature');
const mockAPICall = (instance: any, apiCallID: string, apiData: any) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    runEngine.sendMessage("Unit Test", msgSucessRestAPI);
  }
  
defineFeature(feature, (test) => {

    test('User navigates to ProfileScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: ProfileScreen;

        given('I am a User loading ProfileScreen', () => {
            exampleBlockA = shallow(<ProfileScreen {...screenProps} />);
        });

        when('I navigate to the ProfileScreen', () => {
            instance = exampleBlockA.instance() as ProfileScreen
        });

        then('ProfileScreen will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
            instance.downloadFileError("test")
        });

        then('I can enter text with out errors', () => {
            let btnGoSettings = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoSettings');
            btnGoSettings.simulate('press');

            let btnGoChangePass = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoChangePass');
            btnGoChangePass.simulate('press');

            let btnGoDelete = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoDelete');
            btnGoDelete.simulate('press');

            let btnDownloadCv = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnDownloadCv');
            btnDownloadCv.simulate('press');

            let btnGoFAQ = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoFAQ');
            btnGoFAQ.simulate('press');

            let btnGoLogout = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoLogout');
            btnGoLogout.simulate('press');
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can select the button with with out errors', () => {
            instance.getDataProfileFailureCallBack("error test")
            const getAdsRestApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1);
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                { "email": "siya@gmail.com", "first_name": "Shubham", "full_phone_number": "917007104053", "last_name": "Mishra", "linkedin_url": "", "profile_pic": { "url": "https://minio.b332772.dev.eastus.az.svc.builder.cafe/sbucket/uploads/bx_block_profile_bio/profile_bio/selfie_picture/389/4be50641-7f10-4bd0-ae5a-c7a5cfac9da5.jpg" } });
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1.messageId);
            instance.getProfileScreenApiCallId = getAdsRestApi1.messageId
            runEngine.sendMessage("Unit Test", getAdsRestApi1);
        });

        then('I can download with out errors', () => {
            const getCVUrlApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getCVUrlApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi);
            getCVUrlApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    "data": {}
                });

            getCVUrlApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi.messageId);
            instance.getCVUrlApiCallId = getCVUrlApi.messageId

            instance.getCVLinkSuccessCallBack(responceOfAPI)
            runEngine.sendMessage("Unit Test", getCVUrlApi);
        });

        then('I can leave the screen with out errors', () => {
            const getCVUrlApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getCVUrlApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi1);
            getCVUrlApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    "errors": []
                });

            getCVUrlApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getCVUrlApi1.messageId);
            instance.getCVUrlApiCallId = getCVUrlApi1.messageId
            runEngine.sendMessage("Unit Test", getCVUrlApi1);
            instance.onLogoutProfile();
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
    test('User navigates to ProfileScreen and try to download the pdf', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: ProfileScreen;

        given('I am a User loading ProfileScreen', () => {
            exampleBlockA = shallow(<ProfileScreen {...screenProps} />);
        });

        when('I navigate to the ProfileScreen', () => {
            instance = exampleBlockA.instance() as ProfileScreen
            let buttonCv = exampleBlockA.findWhere((node) => node.prop('testID') === "btnDownloadCv");
            buttonCv.simulate();
            mockAPICall(instance,"getCVUrlApiCallId",responceOfAPIEmpty)
        });

       

       

      
    });
});
