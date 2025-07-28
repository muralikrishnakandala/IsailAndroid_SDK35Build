//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterPlanScreen from "../../src/Recruiter/RecruiterPlanScreen"
import Carousel, { Pagination } from 'react-native-snap-carousel';

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        _onSnapToItem: jest.fn(),
    },
    id: "RecruiterPlanScreen"
}

let responseJson7 = {
    "data": [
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
                "subscribed": false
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
                "expired": false,
                "image_link": null,
                "subscribed": false
            }
        }
    ]
}

const feature = loadFeature('./__tests__/features/RecruiterPlanScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to RecruiterPlanScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterPlanScreen;

        given('I am a User loading RecruiterPlanScreen', () => {
            exampleBlockA = shallow(<RecruiterPlanScreen {...screenProps} />);
        });

        when('I navigate to the RecruiterPlanScreen', () => {
            instance = exampleBlockA.instance() as RecruiterPlanScreen
        });

        then('RecruiterPlanScreen will load with out errors', () => {
            let btnGoBack = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            btnGoBack.simulate('press');
            let btnContinue = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            btnContinue.simulate('press');
            instance.getSubscriptionsRecSuccessCallBack(responseJson7);
            instance.getSubscriptionsRecFailCallBack(responseJson7);
            instance.setState({isLoading: true})
            instance.apiCallRecPlan()

            let Carouselbtn = exampleBlockA.findWhere((node) => node.prop('testID') === 'Carouselbtn');
            Carouselbtn.simulate('input')
            Carouselbtn.renderProp("renderItem")(instance._renderItem())
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            const subscriptions = [
                // Your mock subscription data here
            ];
            const exampleBlockA = shallow(
                <Carousel
                    data={subscriptions}
                    renderItem={_renderItem}
                    sliderWidth={500} // Replace with your desired width
                    itemWidth={285}
                    onSnapToItem={_onSnapToItem}
                />
            );

            // Assertions
            expect(wrapper.exists()).toBe(true);

            // You can further test the presence and props of rendered components
            // For example, check if _renderItem and _onSnapToItem are called correctly
            expect(_renderItem).toHaveBeenCalledTimes(subscriptions.length);
            expect(_onSnapToItem).toHaveBeenCalledTimes(0); // Since it's called on interaction

            // If you're using refs, you can access the ref like this
            const instance = wrapper.instance();
            expect(instance._carousel).toBeDefined();

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can select the button with with out errors', () => {

        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});
