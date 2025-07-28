//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import React from "react";
import RecruiterSettingsScreen from "../../src/Recruiter/RecruiterSettingsScreen"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "Settings2"
}
jest.mock('../../../../../node_modules/@react-native-community/async-storage-backend-legacy/src/index.ts', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn()
    }
})
jest.mock('../../../../framework/src/Utilities', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn()
    }
})
const feature = loadFeature('./__tests__/features/RecruiterSettingsScreen-scenario.feature');
const subscriptionData = {
    data: [
        {
            "id": "2",
            "type": "subscription",
            "attributes": {
                "name": "Plan A",
                "price": "2000.0",
                "description": {
                    "1": "Benefit 1",
                    "2": "Benefit 2"
                },
                "valid_up_to": "2024-07-05",
                "expired": false,
                "image_link": null,
                "subscribed": true
            }
        },
        {
            "id": "3",
            "type": "subscription",
            "attributes": {
                "name": "Plan B",
                "price": "3000.0",
                "description": {
                    "1": "Bumpper Offer 1",
                    "2": "Bumper offer 2",
                    "3": "Best Offer 3"
                },
                "valid_up_to": "2023-09-29",
                "expired": true,
                "image_link": null,
                "subscribed": true
            }
        },
        {
            "id": "5",
            "type": "subscription",
            "attributes": {
                "name": "New plan added",
                "price": "9999.0",
                "description": {
                    "1": "Bumpper Offer 1 new",
                    "2": "Bumper offer 2 new",
                    "3": "Best Offer 3"
                },
                "valid_up_to": "2026-03-14",
                "expired": false,
                "image_link": null,
                "subscribed": true
            }
        }
    ]
}
const mockApICall = (instance: any, apiCallID: string, apiData: object, responseType: number) => {
    const msgSucessRestAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
    msgSucessRestAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgSucessRestAPI.messageId);
    msgSucessRestAPI.addData(getName(responseType), apiData);
    instance[apiCallID] = msgSucessRestAPI.messageId
    runEngine.sendMessage("Unit Test", msgSucessRestAPI)
}
defineFeature(feature, (test) => {

    test('User navigates to RecruiterSettingsScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterSettingsScreen;

        given('I am a User loading RecruiterSettingsScreen', () => {
            exampleBlockA = shallow(<RecruiterSettingsScreen {...screenProps} />);
        });
        when("i navigated to the RecruiterSettingsScreen and network gets called to get card details", () => {
            instance = exampleBlockA.instance() as RecruiterSettingsScreen
            mockApICall(instance, "makeCardPaymentCallId", {}, MessageEnum.RestAPIResponceSuccessMessage)
        })
        when("i navigated to the RecruiterSettingsScreen and network gets called to get card details", () => {
            mockApICall(instance, "makeCardPaymentCallId", { data: [{ attributes: { default: true, card: { last4: 1234 } } }, { attributes: { default: true, card: { last4: 1234 } } }] }, MessageEnum.RestAPIResponceSuccessMessage)
            mockApICall(instance, "makeCardPaymentCallId", { data: [{ attributes: { default: false, card: { last4: 1234 } } }, { attributes: { default: false, card: { last4: 1234 } } }] }, MessageEnum.RestAPIResponceSuccessMessage)
        })
        when('I navigate to the RecruiterSettingsScreen', () => {
            instance = exampleBlockA.instance() as RecruiterSettingsScreen
        });

        then('RecruiterSettingsScreen will load with out errors', () => {
            instance.apiCallRecSettingScreen(subscriptionData);
            const tokenMsg: Message = new Message(
                getName(MessageEnum.SessionResponseMessage)
            )
            tokenMsg.addData(getName(MessageEnum.SessionResponseToken), 'TOKEN')
            tokenMsg.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                subscriptionData
            )
            runEngine.sendMessage('Unit Test', tokenMsg)

            const msgLocationsAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            msgLocationsAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), msgLocationsAPI.messageId);
            instance.getSubscriptionApiCall = msgLocationsAPI.messageId
            runEngine.sendMessage("Unit Test", msgLocationsAPI)
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoSetting');
            buttonComponent.simulate('press');
        });

        then('I can select the button with with out errors', () => {
            let listItemSettings = exampleBlockA.findWhere((node) => node.prop('testID') === 'listItemSettings');
            listItemSettings.simulate('press');

            let listItemSettings2 = exampleBlockA.findWhere((node) => node.prop('testID') === 'listItemSettings2');
            listItemSettings2.simulate('press');

            let switchRec = exampleBlockA.findWhere((node) => node.prop('testID') === 'switchRec');
            switchRec.props().onValueChange(true)

            let updateNotiAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            updateNotiAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), updateNotiAPI);
            updateNotiAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {
                data: {
                    attributes: {
                        notify: true
                    }
                }
            });
            instance.apiUpdateNotificationRec = updateNotiAPI
            runEngine.sendMessage("Unit Test", updateNotiAPI)
        });

        then('I can leave the screen with out errors', () => {
            const recruiterLocationBtn = exampleBlockA.findWhere((node) => node.prop('testID') === 'recruiterLocationBtn');
            recruiterLocationBtn.simulate('press')
            instance.componentWillUnmount()

            // let cardDetails = exampleBlockA.findWhere((node) => node.prop('testID') === 'cardDetails');
            // cardDetails.simulate('press');

            instance.getLocationDataOfRec(subscriptionData)
            instance.getSubscriptionsRecPlanFirstSuccessCallBack(subscriptionData);
            instance.handleSubscriptionApi(subscriptionData);

            const initialState = {
                storedCityOfRec: 'Mumbai,Maharastra,India..',
            };
            const instance1 = exampleBlockA.instance();
            instance1.setState(initialState);
            const updatedState1 = exampleBlockA.state();
            const storedCityOfRecText1 = exampleBlockA.find('Text').at(2).props().children;

            const initialState1 = {
                storedCityOfRec: 'Mumbai',
            };
            const instance2 = exampleBlockA.instance();
            instance2.setState(initialState1);
            const updatedState2 = exampleBlockA.state();
            expect(updatedState2.storedCityOfRec).toEqual('Mumbai');
            const storedCityOfRecText = exampleBlockA.find('Text').at(2).props().children;
            instance.receive(subscriptionData)

            expect(exampleBlockA).toBeTruthy();
        });

        then("User navigate to the card details screen", () => {
            let cardDetailsButton = exampleBlockA.findWhere((node) => node.prop('testID') === 'cardDetails');
            cardDetailsButton.simulate('press');
            let cardDetailsTextButton = exampleBlockA.findWhere((node) => node.prop('testID') === 'CardDetailsScreenNavigation');
            cardDetailsTextButton.simulate('press');
        });
    });


});
