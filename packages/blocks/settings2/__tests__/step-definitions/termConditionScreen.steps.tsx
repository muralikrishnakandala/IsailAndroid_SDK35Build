//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import TermConditionScreen from "../../src/TermConditionScreen"

const screenProps = {
    navigation: {
        navigate: jest.fn(),
        goBack: jest.fn()
    },
    id: "TermConditionScreen",
}

const feature = loadFeature('./__tests__/features/termConditionScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to TermConditionScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: TermConditionScreen;

        given('I am a User loading TermConditionScreen', () => {
            exampleBlockA = shallow(<TermConditionScreen {...screenProps} />);
        });

        when('I navigate to the TermConditionScreen', () => {
            instance = exampleBlockA.instance() as TermConditionScreen
        });

        then('TermConditionScreen will load with out errors', () => {
            //call api
            const msgTransSucessRestAPI: any = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTransSucessRestAPI
            );

            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: {
                        id: "1",
                        type: "privacy_policy",
                        attributes: {
                            title: "Service Policy",
                            description: "<p><strong style=\"background-color: transparent; color: rgb(0, 0, 0);\">1. Acceptance of Terms</strong></p><p><span style=\"background-color: transparent; color: rgb(0, 0, 0);\">1.1 Welcome to iSail (\"we,\" \"us,\" or \"our\"). By downloading, installing, or using the iSail (the \"App\"), you agree to comply with and be bound by the following terms and conditions (the \"Terms\"). If you do not agree with the Terms, please refrain from using the App",
                            title_font_style: "Bold",
                            title_font_color_code: "0xFF0000",
                            description_font_style: "Italic",
                            description_font_color_code: "0x00FF00"
                        }
                    }
                }
            );

            msgTransSucessRestAPI.messageId = "apiGetTermCallId";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
            //test ui renderr
            expect(exampleBlockA).toBeTruthy();
        });

        then('TermConditionScreen will load with error', () => {
            //call api
            const msgTransSucessRestAPI = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTransSucessRestAPI
            );

            msgTransSucessRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    data: null
                }
            );

            msgTransSucessRestAPI.messageId = "apiGetTermCallId";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
        });

        then('I can select the button with with out errors', () => {
            //call api check error
            const msgTermFailRestAPI = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
            );
            msgTermFailRestAPI.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                msgTermFailRestAPI
            );

            msgTermFailRestAPI.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    error: "test"
                }
            );

            msgTermFailRestAPI.messageId = "apiGetTermCallId";

            runEngine.sendMessage("Unit Test", msgTermFailRestAPI)
        });

        then('I can leave the screen with out errors', () => {
            const btnTermConditionGoBack = exampleBlockA.find({ testID: "btnTermConditionGoBack" });
            btnTermConditionGoBack.props().onPress();
        });
    });
});