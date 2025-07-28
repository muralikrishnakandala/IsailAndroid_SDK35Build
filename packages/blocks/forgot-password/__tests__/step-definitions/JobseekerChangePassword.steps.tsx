//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 

import * as helpers from '../../../../framework/src/Helpers';
import React from "react";
import JobseekerChangePassword from "../../src/JobseekerChangePassword/JobseekerChangePassword";

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    route: { params: { propsDetail: '' } },
    id: "jobdetail"
}

const feature = loadFeature('./__tests__/features/JobseekerChangePassword-scenario.feature');
jest.useFakeTimers();
defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, "getOS").mockImplementationOnce(() => "iOS").mockImplementationOnce(() => "web").mockImplementationOnce(() => "android")

    });

    test('User navigates to JobseekerChangePassword', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobseekerChangePassword;

        given('I am a User loading JobseekerChangePassword', () => {
            exampleBlockA = shallow(<JobseekerChangePassword {...screenProps} />);
        });

        when('I navigate to the JobseekerChangePassword', () => {
            instance = exampleBlockA.instance() as JobseekerChangePassword

        });

        then('JobseekerChangePassword will load with out errors', () => {
            instance.renderHeader();
            instance.informationView();
            instance.changePassword();
            instance.popUpModel();

            instance.state.modalVisible == true && jest.advanceTimersByTime(3000);

            let txtInputCurrentPassword = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputCurrentPassword");
            txtInputCurrentPassword.simulate('changeText', 'currentPassword');

            let txtInputNewPassword = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputNewPassword");
            txtInputNewPassword.simulate('changeText', 'newPassword');

            let txtInputConfirmNewPassword = exampleBlockA.findWhere((node) => node.prop('testID') === "txtInputConfirmNewPassword");
            txtInputConfirmNewPassword.simulate('changeText', 'confirmNewPassword');
            instance.apiCallJobSeeker();

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can go back with out errors', () => {
            const body = {
                new_password: 'Admin12345',
                current_password: 'Admin12344',
                new_password_confirmation: 'Admin12345'
            }
            const msgLoadDataAPI = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgLoadDataAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgLoadDataAPI.messageId
            );
            msgLoadDataAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: body,
                    meta: [{}]
                }
            );
            instance.apiGetAccessUpdateCallId = msgLoadDataAPI.messageId;
            runEngine.sendMessage("Unit Test", msgLoadDataAPI);
        });

        then('I can select Change Password Now with out errors', () => {
            let btnSave = exampleBlockA.findWhere((node) => node.prop('testID') === "btnSave");
            btnSave.simulate('press');
            let modalChooseSelctPhoto = exampleBlockA.findWhere(node => node.prop("testID") == 'modalChooseSelctPhoto')
            modalChooseSelctPhoto.invoke('onRequestClose')();
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});
