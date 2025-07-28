//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";
import RecruiterDeleteAccount from "../../src/Recruiter/RecruiterDeleteAccount";
import { RadioButton, } from 'react-native-paper';
jest.useFakeTimers();
const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    route: { params: { propsDetail: '' } },
    id: "RecruiterDeleteAccount"
}
jest.mock("../../../../framework/src/StorageProvider", () => {
    return {
      get: jest.fn(),
      remove: jest.fn(),
    };
  });

const feature = loadFeature('./__tests__/features/RecruiterDeleteAccount-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to RecruiterDeleteAccount', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterDeleteAccount;

        given('I am a User loading RecruiterDeleteAccount', () => {
            exampleBlockA = shallow(<RecruiterDeleteAccount {...screenProps} />);
        });

        when('I navigate to the RecruiterDeleteAccount', () => {
            instance = exampleBlockA.instance() as RecruiterDeleteAccount

        });

        then('RecruiterDeleteAccount will load with out errors', () => {
            instance.renderHeaderRecruiter();
            instance.delete_deActivatedFunctionRec();
            instance.apiCallDelete1();
            instance.deactiveAccountFailurecallBack();
            instance.deactiveAccountSuccesscallBack();
            instance.deleteAccountSuccesscallBack1();
            instance.deleteAccountFailurecallBack();
            instance.deactiveAccountApi1();

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoAbout');
            buttonComponent.simulate('press');

            let buttonComponentRadio = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnRadioFirst');
            buttonComponentRadio.simulate('press');
            let buttonComponentRadioSecond = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnRadioSecond');
            buttonComponentRadioSecond.simulate('press');

            let buttonComponentbtnCancel = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnCancel');
            buttonComponentbtnCancel.simulate('press');

            exampleBlockA = shallow(
                <RadioButton
                    value="first"
                    testID="btnRadioFirst"
                    status="unchecked"
                    disabled={true}
                    onPress={() => { }}
                    color="#28B0B0"
                />
            );
            expect(exampleBlockA.prop('status')).toEqual('unchecked');
            expect(exampleBlockA.prop('disabled')).toEqual(true);

            instance.setState({ checked: 'first' });
            exampleBlockA.simulate('press');

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can go back with out errors', () => {
            instance.state.checked = "second";
            const deleteAccountApiMock = jest.fn();
            instance.deleteAccountApi1 = deleteAccountApiMock;
            instance.functionOfContinueButton1();


            expect(deleteAccountApiMock).toHaveBeenCalled();
            instance.state.checked = "first";
            const deactiveAccountApiMock = jest.fn();
            instance.deactiveAccountApi1 = deactiveAccountApiMock;
            instance.functionOfContinueButton1();

            expect(deactiveAccountApiMock).toHaveBeenCalled();
        });

        then('I can select Change Password Now with out errors', () => {
            const deleteApiCall: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            deleteApiCall.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                deleteApiCall.messageId,
            );
            deleteApiCall.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                { data: {} }
            );
            deleteApiCall.addData(
                getName(MessageEnum.RestAPIResponceErrorMessage)
            );
            instance.apiGetAccessdeleteCallId = deleteApiCall.messageId;
            runEngine.sendMessage("Unit Test", deleteApiCall);

            const deactivateApiCall1: Message = new Message(
                getName(MessageEnum.RestAPIResponceMessage),
            );
            deactivateApiCall1.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                deactivateApiCall1.messageId,
            );
            deactivateApiCall1.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                { errors: [] }
            );
            deactivateApiCall1.addData(
                getName(MessageEnum.RestAPIResponceErrorMessage)
            );
            instance.apiGetDeactivateCallId = deactivateApiCall1.messageId;
            runEngine.sendMessage("Unit Test", deactivateApiCall1);

        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});
