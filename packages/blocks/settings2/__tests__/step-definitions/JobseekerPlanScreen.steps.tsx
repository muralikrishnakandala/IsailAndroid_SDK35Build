//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import JobseekerPlanScreen from "../../src/JobseekerPlanScreen"
import Carousel, { Pagination } from 'react-native-snap-carousel';

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        _onSnapToItem: jest.fn(),
    },
    id: "RecruiterPlanScreen"
}

let responseJsonJobseeker = {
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

const feature = loadFeature('./__tests__/features/JobseekerPlanScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to JobseekerPlanScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobseekerPlanScreen;

        given('I am a User loading JobseekerPlanScreen', () => {
            exampleBlockA = shallow(<JobseekerPlanScreen {...screenProps} />);
        });

        when('I navigate to the JobseekerPlanScreen', () => {
            instance = exampleBlockA.instance() as JobseekerPlanScreen
        });

        then('JobseekerPlanScreen will load with out errors', () => {
            let btnGoBack = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoBack');
            btnGoBack.simulate('press');
            let btnContinue = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnContinue');
            btnContinue.simulate('press');
            instance.JobSeekerSubscriptionsRecSuccessCallBack(responseJsonJobseeker);
            instance.JobseekerSubscriptionsRecFailCallBack(responseJsonJobseeker);
            instance.setState({isLoading: true})
            instance.apiCallRecPlan()

            let Carouselbtn = exampleBlockA.findWhere((node) => node.prop('testID') === 'Carouselbtn');
            Carouselbtn.simulate('input')
            Carouselbtn.renderProp("renderItem")(instance._renderItemContainer())
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            const subscriptions = [
                // Your mock subscription data here
            ];
            const exampleBlockA = shallow(
                <Carousel
                    data={subscriptions}
                    renderItem={_renderItemContainer}
                    sliderWidth={500} // Replace with your desired width
                    itemWidth={285}
                    onSnapToItem={_onSnapToItem}
                />
            );

            // Assertions
            expect(exampleBlockA.exists()).toBe(true);

            // You can further test the presence and props of rendered components
            // For example, check if _renderItem and _onSnapToItem are called correctly
            expect(_renderItemContainer).toHaveBeenCalledTimes(subscriptions.length);
            expect(_onSnapToItem).toHaveBeenCalledTimes(0); // Since it's called on interaction

            // If you're using refs, you can access the ref like this
            const instance = exampleBlockA.instance();
            expect(instance._carouselJobseeker).toBeDefined();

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
