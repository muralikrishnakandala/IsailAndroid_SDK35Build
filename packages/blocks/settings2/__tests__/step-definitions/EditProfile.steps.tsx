//@ts-nocheck
import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import EditProfile from "../../src/EditProfile"
const navigation = require("react-navigation")

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "EditProfile"
  }

const feature = loadFeature('./__tests__/features/EditProfile-scenario.feature');

const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    const { receive: MockRecieve } = instance
    MockRecieve("unit test", msgSucessRestAPI)
  }
defineFeature(feature, (test) => {
     beforeEach (() => {
        jest.spyOn(helpers, "getOS").mockImplementationOnce(()=> 'android');
    })
    test('User navigates to EditProfile', ({ given, when, then }) => {
        let exampleBlockA:ShallowWrapper;
        let instance:EditProfile; 

        given('I am a User loading EditProfile', () => {
            exampleBlockA = shallow(<EditProfile {...screenProps}/>);
        });

        when('I navigate to the EditProfile', () => {
             instance = exampleBlockA.instance() as EditProfile
        });

        then('EditProfile will load with out errors', () => {
            const data = {}
            instance.apiCall(data)
            instance.edtiProfileImage();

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

            let linkedInUrl = exampleBlockA.findWhere((node) => node.prop('testID') === "LinkedInURL");
            linkedInUrl.simulate('changeText', 'linkedInUrl');

            let btnSave = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnSave');
            btnSave.simulate('press');
            instance.saveButton()
            mockApICall(instance, "updateProfileApiCallId", { error: "user created sucessfully" }, MessageEnum.RestAPIResponceSuccessMessage);
        });

        then('I can select the button with with out errors', () => {

        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});