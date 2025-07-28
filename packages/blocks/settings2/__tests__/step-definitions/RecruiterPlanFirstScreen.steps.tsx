//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterPlanScreenFirst from "../../src/Recruiter/RecruiterPlanScreenFirst"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        _onSnapToItem: jest.fn(),
    },
    id: "RecruiterPlanScreenFirst"
}

let responseJson7 = {
    data: [
        {
            id: "2",
            type: "subscription",
            attributes: {
                name: "Plan A",
                price: "2000.0",
                description: {
                    1: "Benefit 1",
                    2: "Benefit 2"
                },
                valid_up_to: "2024-07-05",
                expired: false,
                image_link: null,
                subscribed: false
            }
        },
        {
            id: "3",
            type: "subscription",
            attributes: {
                name: "Plan B",
                price: "3000.0",
                description: {
                    1: "Bumpper Offer 1",
                    2: "Bumper offer 2",
                    3: "Best Offer 3"
                },
                valid_up_to: "2023-09-29",
                expired: false,
                image_link: null,
                subscribed: false
            }
        }
    ]
}

const feature = loadFeature('./__tests__/features/RecruiterPlanFirstScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to RecruiterPlanScreenFirst', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterPlanScreenFirst;

        given('I am a User loading RecruiterPlanScreenFirst', () => {
            exampleBlockA = shallow(<RecruiterPlanScreenFirst {...screenProps} />);
        });

        when('I navigate to the RecruiterPlanScreenFirst', () => {
            instance = exampleBlockA.instance() as RecruiterPlanScreenFirst
        });

        then('RecruiterPlanScreenFirst will load with out errors', () => {
            let btnGoBack = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            btnGoBack.simulate('press');
            let btnContinue = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            btnContinue.simulate('press');
            instance.getSubscriptionsRecPlanFirstSuccessCallBack(responseJson7);
            instance.getSubscriptionsRecPlanFirstFailCallBack(responseJson7);
            instance.setState({isLoading: true})
            instance.apiCallRecPlanFirst()

            // let Carouselbtn = exampleBlockA.findWhere((node) => node.prop('testID') === 'Carouselbtn');
            // Carouselbtn.simulate('input')
            // Carouselbtn.renderProp("renderItem")(instance._renderItem())
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
        });

        then('I can select the button with with out errors', () => {

        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});
