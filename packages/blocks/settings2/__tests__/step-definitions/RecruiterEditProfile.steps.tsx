//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterEditProfile from "../../src/Recruiter/RecruiterEditProfile"
const navigation = require("react-navigation")

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "RecruiterEditProfile"
}
const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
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

const feature = loadFeature('./__tests__/features/RecruiterEditProfile-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to RecruiterEditProfile', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterEditProfile;

        given('I am a User loading RecruiterEditProfile', () => {
            exampleBlockA = shallow(<RecruiterEditProfile {...screenProps} />);
        });

        when('I navigate to the RecruiterEditProfile', () => {
            instance = exampleBlockA.instance() as RecruiterEditProfile
        });

        then('RecruiterEditProfile will load with out errors', () => {
            const data = {}
            instance.apiCallEdit(data)
            instance.getDataSuccesscallBacks(responce)
            instance.getDataFailurecallBacks(responce)

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoAbout');
            buttonComponent.simulate('press');

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            let txtInputFullName = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputFirstName");
            txtInputFullName.simulate('changeText', 'firstName');

            let txtInputLastName = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputLastName");
            txtInputLastName.simulate('changeText', 'lastName');

            let txtInputEmail = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputEmail");
            txtInputEmail.simulate('changeText', 'email');

            let txtInputPhone = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputPhone");
            txtInputPhone.simulate('changeText', 'phone');
        });

        then('I can select the button with with out errors', () => {
            let btnSave = exampleBlockA.findWhere((node) => node.prop('testID') === "btnSave");
            btnSave.simulate('press');
            let recruiterEditProfileImageBtn = exampleBlockA.findWhere((node) => node.prop('testID') === "recruiterEditProfileImageBtn");
            recruiterEditProfileImageBtn.simulate('press');
            mockApICall(instance, "editProfileApiCallId", { error: "user created sucessfully" }, MessageEnum.RestAPIResponceSuccessMessage);
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});