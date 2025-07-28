//@ts-nocheck
import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";

import EmailAccountRegistration from "../../src/JobSeeker/SignupYourPlanScreen"
import { View } from "react-native"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn()
    },
    id: "email-account-registration-scenario",
    route: {}
  }

const feature = loadFeature('./__tests__/features/signup-your-plan-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Register Email Account', ({ given, when, then }) => {
        let emailAccountRegistrationWrapperRegistration:ShallowWrapper;
        let planWrapper:ShallowWrapper;
        let instance:EmailAccountRegistration; 

        given('I am a User attempting to Register after confirming OTP', () => {
            emailAccountRegistrationWrapperRegistration = shallow(<EmailAccountRegistration {...screenProps}/>)
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy()  
        });

        when('I navigate to the Registration Screen', () => {
            instance = emailAccountRegistrationWrapperRegistration.instance() as EmailAccountRegistration

            const getSubscriptionApi = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getSubscriptionApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getSubscriptionApi);
            getSubscriptionApi.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
            {
                "errors": []
            });

            getSubscriptionApi.addData(getName(MessageEnum.RestAPIResponceDataMessage), getSubscriptionApi.messageId);
            instance.getSubscriptionApiCall = getSubscriptionApi.messageId
            runEngine.sendMessage("Unit Test", getSubscriptionApi);

            const getSubscriptionApi1 = new Message(getName(MessageEnum.RestAPIResponceMessage))
            getSubscriptionApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getSubscriptionApi1);
            getSubscriptionApi1.addData(getName(MessageEnum.RestAPIResponceSuccessMessage), 
            {
                "data": {}
            });

            getSubscriptionApi1.addData(getName(MessageEnum.RestAPIResponceDataMessage), getSubscriptionApi1.messageId);
            instance.getSubscriptionApiCall = getSubscriptionApi1.messageId
            runEngine.sendMessage("Unit Test", getSubscriptionApi1);
        });

        then('I can go back with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
        });

        then('I can select continue with out errors', () => {
            let buttonComponent = emailAccountRegistrationWrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            buttonComponent.simulate('press')
        });

        then('I can select any plan with out errors', () => {
            const obj = {
                item: {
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
                        "subscribed": false
                    }
                },
                isActive: true
            }
            instance.renderServices(obj)

            const obj2 = {
                item: {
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
                        "subscribed": false
                    }
                },
                isActive: false
            }
            instance.renderServices(obj2)

            const obj1 = {
                item: {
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
                        "subscribed": false
                    }
                },
                index: 0
            }
            instance._renderItem(obj1)
            instance.setState({activeSlide: false})
            instance._renderItem(obj1)
            const services = {
                item: [
                    { key: "1", value: "Benefit 1" },
                    { key: "2", value: "Benefit 2" }
                ],
                index: 0
            }
            planWrapper = shallow(
                <View>
                    {instance._renderItem(obj1)}
                </View>
            )
            let flatList = planWrapper.findWhere((node) => node.prop('testID') === 'serviceList-0');
            flatList.renderProp("renderItem")(services);

            flatList.props().keyExtractor({ id: 3 });

            flatList.simulate("press");
            emailAccountRegistrationWrapperRegistration.find('Carousel').simulate('snapToItem')
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount();
            expect(emailAccountRegistrationWrapperRegistration).toBeTruthy();
        });

    });

});
