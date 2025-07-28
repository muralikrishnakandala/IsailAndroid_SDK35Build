//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import FrequencyScreen from "../../src/Recruiter/FrequencyScreen"
import { View } from "react-native"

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
    id: "FrequencyScreen"
}

const feature = loadFeature('./__tests__/features/FrequencyScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to FrequencyScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: FrequencyScreen;

        given('I am a User loading FrequencyScreen', () => {
            exampleBlockA = shallow(<FrequencyScreen {...screenProps} />);
        });

        when('I navigate to the FrequencyScreen', () => {
            instance = exampleBlockA.instance() as FrequencyScreen
        });

        then('FrequencyScreen will load with out errors', () => {
            const getAdsRestApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi);
            getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    "errors": [
                        {
                            "message": "No ads present"
                        }
                    ]
                });

            getAdsRestApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi.messageId);
            instance.apiGetAdsFrequency = getAdsRestApi.messageId
            const { receive: mockResponse } = instance
            mockResponse("test 1", getAdsRestApi)

            const getAdsRestApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1);
            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    "data": {}
                });

            getAdsRestApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getAdsRestApi1.messageId);
            instance.apiGetAdsFrequency = getAdsRestApi1.messageId
            const { receive: mockResponse1 } = instance
            mockResponse1("test 1", getAdsRestApi1)
        });

        then('I can go back with out errors', () => {
            let btnGoBack = exampleBlockA.findWhere((node) => node.prop("testID") === "btnGoBack");
            btnGoBack.simulate('press')
        });

        then('Ads renders with out errors', () => {
            let adsFlatlist = exampleBlockA.findWhere((node) => node.prop("testID") === "frequencyList");
            adsFlatlist.prop('renderItem')({ item: { "id": "6", "type": "ads_frequency", "attributes": { "name": "6 per 100", "value": 6, "joblistings_count": 100 } } })
            adsFlatlist.props().keyExtractor({ id: "1" });
        });

        then('I can select frequency options with out errors', () => {
            let itemWrapper = shallow(<View>{instance.renderFrequencyItem({ "id": "6", "type": "ads_frequency", "attributes": { "name": "6 per 100", "value": 6, "joblistings_count": 100 } }, 0)}</View>);
            let selectFrequency = itemWrapper.findWhere(
                (node) =>
                    node.prop("testID") === "btnSelectFrequency",
            );
            selectFrequency.simulate("press");
            expect(selectFrequency).toHaveLength(1);

            const setFrequencyApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            setFrequencyApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), setFrequencyApi);
            setFrequencyApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    "data": {}
                });

            setFrequencyApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), setFrequencyApi.messageId);
            instance.apiSetAdsFrequency = setFrequencyApi.messageId
            const { receive: mockResponse1 } = instance
            mockResponse1("test 1", setFrequencyApi)

            const setFrequencyApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            setFrequencyApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), setFrequencyApi1);
            setFrequencyApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    "errors": []
                });

            setFrequencyApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), setFrequencyApi1.messageId);
            instance.apiSetAdsFrequency = setFrequencyApi1.messageId
            const { receive: mockResponse } = instance
            mockResponse("test 1", setFrequencyApi1)
        });

        then('I can leave the screen with out errors', () => {
            instance.renderFrequency()
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});
