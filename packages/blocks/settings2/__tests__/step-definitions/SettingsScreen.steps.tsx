//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'
import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";

import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import React from "react";
import SettingsScreen from "../../src/SettingsScreen"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "Settings2"
}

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

const feature = loadFeature('./__tests__/features/SettingsScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to SettingsScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: SettingsScreen;

        given('I am a User loading SettingsScreen', () => {
            exampleBlockA = shallow(<SettingsScreen {...screenProps} />);
        });

        when('I navigate to the SettingsScreen', () => {
            instance = exampleBlockA.instance() as SettingsScreen
        });

        then('SettingsScreen will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
            let txtSwitch11 = exampleBlockA.findWhere((node) => node.prop('testID') === 'txtSwitch11');
            txtSwitch11.props().onValueChange(true)

            let updateNotiAPI = new Message(getName(MessageEnum.RestAPIResponceMessage))
            updateNotiAPI.addData(getName(MessageEnum.RestAPIResponceDataMessage), updateNotiAPI);
            updateNotiAPI.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), {  
                data: {
                    attributes: {
                        notify: true
                    }
                }
            });
            instance.apiUpdateNotification = updateNotiAPI
            runEngine.sendMessage("Unit Test", updateNotiAPI)
        });

        then('I can enter text with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoSetting');
            buttonComponent.simulate('press');
            let txtSwitch = exampleBlockA.findWhere((node) => node.prop('testID') === "txtSwitch11");
            txtSwitch.simulate("ValueChange", (instance.state.isEnabled))

            let listItemSettings2 = exampleBlockA.findWhere((node) => node.prop('testID') === 'listItemSettings2');
            listItemSettings2.simulate('press');

            // let cardDetails = exampleBlockA.findWhere((node) => node.prop('testID') === 'cardDetails');
            // cardDetails.simulate('press');

            let locationNavigation = exampleBlockA.findWhere((node) => node.prop('testID') === 'locationNavigation');
            locationNavigation.simulate('press');

            let jobseekerPlanScreenFirstNavigation = exampleBlockA.findWhere((node) => node.prop('testID') === 'jobseekerPlanScreenFirstNavigation');
            jobseekerPlanScreenFirstNavigation.simulate('press');

            // let CardDetailsScreenNavigation = exampleBlockA.findWhere((node) => node.prop('testID') === 'CardDetailsScreenNavigation');
            // CardDetailsScreenNavigation.simulate('press');
        });

        then('I can select the button with with out errors', () => {
            instance.apiCallJobSettingScreen(subscriptionData);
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
            instance.apiGetJobSupscriptionPlan = msgLocationsAPI.messageId
            runEngine.sendMessage("Unit Test", msgLocationsAPI)
        });

        then('I can leave the screen with out errors', () => {
            instance.getLocationDataOfJob(subscriptionData);
            instance.handleJobSubscriptionApi(subscriptionData);
            instance.cards();
            instance.componentWillUnmount()
            instance.termCondition()

            const initialState = {
                storedCityOfJobs: 'Mumbai,Maharastra,India..',
            };
            const instance1 = exampleBlockA.instance();
            instance1.setState(initialState);
            const updatedState1 = exampleBlockA.state();
            const storedCityOfJobsText1 = exampleBlockA.find('Text').at(2).props().children;


            const initialState1 = {
                storedCityOfJobs: 'Mumbai',
              };
              const instance2 = exampleBlockA.instance();
              instance2.setState(initialState1);
              const updatedState2 = exampleBlockA.state();
              expect(updatedState2.storedCityOfJobs).toEqual('Mumbai');
              const storedCityOfJobsText = exampleBlockA.find('Text').at(2).props().children;
            //   expect(storedCityOfJobsText).toEqual('ShortCityName');

            expect(exampleBlockA).toBeTruthy();
        });
    });


});
