//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import FAQScreen from "../../src/FAQScreen"

const screenProps = {
    navigation: {
        navigate: jest.fn(),
        goBack: jest.fn()
    },
    id: "FAQScreen",
}

const responce = {
    data: {
        "id": "2",
        "type": "tutorial",
        attributes: {
            id: 2,
            video_title: "<p><strong>Q1) Do you need a page for frequently asked questions?</strong></p><p>A2) A good FAQ page is an important part of a knowledge base. You can conduct business without it, but having one can help save operational costs and make it easier for customers to solve their own problems.</p><p><strong>Q2) What are other ways to answer frequently asked questions?</strong></p><p>A1) You dont have to use a traditional FAQ page to answer every frequently sked question.</p><p><strong>Q3) How do knowledge bases differ from FAQ pages?</strong></p><p>A3) FAQs list frequently asked questions and answer them. A knowledge base also does this, but it functions as a larger catalog of information and may also provide resources like articles, video tutorials, and downloadable guides.</p>",
            video: {
                "url": null
            },
            "created_at": "2024-02-13T15:13:19.123Z",
            "updated_at": "2024-02-13T15:13:19.123Z"
        }
    }
}

const feature = loadFeature('./__tests__/features/FAQScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to FAQScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: FAQScreen;

        given('I am a User loading FAQScreen', () => {
            exampleBlockA = shallow(<FAQScreen {...screenProps} />);
        });

        when('I navigate to the FAQScreen', () => {
            instance = exampleBlockA.instance() as FAQScreen
        });

        then('FAQScreen will load with out errors', () => {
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
                responce
            );

            msgTransSucessRestAPI.messageId = "apiGetFAQScreenCallId";

            runEngine.sendMessage("Unit Test", msgTransSucessRestAPI);
            //test ui renderr
            expect(exampleBlockA).toBeTruthy();
        });

        then('FAQScreen will load with error', () => {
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

            msgTransSucessRestAPI.messageId = "apiGetfaqStateCallId";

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

            msgTermFailRestAPI.messageId = "apiGetfaqStateCallId";

            runEngine.sendMessage("Unit Test", msgTermFailRestAPI)
        });

        then('I can leave the screen with out errors', () => {
            let btnTermConditionGoBack = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnTermConditionGoBack');
            btnTermConditionGoBack.simulate("press")

            instance.getfaqStateCallApi(responce)
        });
    });
});