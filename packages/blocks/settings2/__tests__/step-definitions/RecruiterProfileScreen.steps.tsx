//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterProfileScreen from "../../src/Recruiter/RecruiterProfileScreen"
 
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
    id: "RecruiterProfileScreen"
}

const responce = {
    "first_name": "Shubham🐯",
    "last_name": "Mishra",
    "email": "siya@gmail.com",
    "full_phone_number": "917007104052",
    "linkedin_url": "",
    "profile_pic": {
        "url": "/uploads/bx_block_profile_bio/profile_bio/selfie_picture/389/61a658fa-0f79-4617-a966-d50b7f901b08.jpg"
    }
}

const feature = loadFeature('./__tests__/features/RecruiterProfileScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to RecruiterProfileScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterProfileScreen;

        given('I am a User loading RecruiterProfileScreen', () => {
            exampleBlockA = shallow(<RecruiterProfileScreen {...screenProps} />);
        });

        when('I navigate to the RecruiterProfileScreen', () => {
            instance = exampleBlockA.instance() as RecruiterProfileScreen
        });

        then('RecruiterProfileScreen will load with out errors', () => {
            expect(screenProps.navigation.addListener).toHaveBeenCalledWith('focus', expect.any(Function));
            instance.getFullNameOfProfileSuccesscallBacks(responce);
            instance.getFullNameOfProfileFailurecallBacks();
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoProfile');
            buttonComponent.simulate('press');

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            let btnGoSettings = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoSettings');
            btnGoSettings.simulate('press');

            let btnGoChangePass = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoChangePass');
            btnGoChangePass.simulate('press');

            let btnGoDelete = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoDelete');
            btnGoDelete.simulate('press');

            let btnGoFAQ = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoFAQ');
            btnGoFAQ.simulate('press');

            // let btnAdsPlan = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnAdsPlan');
            // btnAdsPlan.simulate('press');

            let btnGoLogout = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoLogout');
            btnGoLogout.simulate('press');
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can select the button with with out errors', () => {
            const getAdsRestApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1);
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
            {"email": "siya@gmail.com", "first_name": "Shubham", "full_phone_number": "917007104053", "last_name": "Mishra", "linkedin_url": "", "profile_pic": {"url": "https://minio.b332772.dev.eastus.az.svc.builder.cafe/sbucket/uploads/bx_block_profile_bio/profile_bio/selfie_picture/389/4be50641-7f10-4bd0-ae5a-c7a5cfac9da5.jpg"}});
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1.messageId);
            instance.apiProfileNameCallId = getAdsRestApi1.messageId
            runEngine.sendMessage("Unit Test", getAdsRestApi1);
            
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });

        then("navigate to the ads screen",()=>{
            let btnAdsPlan = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnAdsPlan');
            btnAdsPlan.simulate('press');
        });
        then("User navigate to the advertising plan screen",()=>{
            let btnAdsPlan = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnAdsPlan');
            btnAdsPlan.simulate('press');
            instance.onLogoutRecruiterProfile()
        })
    });
});
