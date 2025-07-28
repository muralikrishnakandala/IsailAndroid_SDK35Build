//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import RecruiterWelcomeAboardScreen from "../../src/Recruiter/RecruiterWelcomeAboardScreen"
const mockNavigate = jest.fn();

const screenProps = {
    navigation: {
        navigate: mockNavigate,
        goBack: mockNavigate,
        reset:mockNavigate
    },
    id: "RecruiterWelcomeAboardScreen"
}

const feature = loadFeature('./__tests__/features/RecruiterWelcomeAboardScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to RecruiterWelcomeAboardScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: RecruiterWelcomeAboardScreen;

        given('I am a User loading RecruiterWelcomeAboardScreen', () => {
            exampleBlockA = shallow(<RecruiterWelcomeAboardScreen {...screenProps} />);
        });

        when('I navigate to the RecruiterWelcomeAboardScreen', () => {
            instance = exampleBlockA.instance() as RecruiterWelcomeAboardScreen
        });

        then('RecruiterWelcomeAboardScreen will load with out errors', () => {
            // const data = {}
            // instance.apiCall(data)
            // instance.UpdateDataSuccesscallBack(data)
            // instance.UpdateDataFailurecallBack(data)

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'exploringID');
            // buttonComponent.simulate('press');

            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {

        });

        then('I can select the button with with out errors', () => {
            const recruiterOnboardStartBtn = exampleBlockA.findWhere((node) => node.prop('testID') === 'recruiterOnboardStartBtn');
            recruiterOnboardStartBtn.simulate('press');
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});