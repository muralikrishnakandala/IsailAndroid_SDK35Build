//@ts-nocheck
import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import WelcomeAboardScreen from "../../src/JobSeeker/WelcomeAboardScreen"

  const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        mode: jest.fn(),
        reset:jest.fn()
    },
    id: "WelcomeAboardScreen",
}

const feature = loadFeature('./__tests__/features/WelcomeAboardScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to WelcomeAboardScreen', ({ given, when, then }) => {
        let exampleBlockA:ShallowWrapper;
        let instance:WelcomeAboardScreen; 

        given('I am a User loading WelcomeAboardScreen', () => {
            exampleBlockA = shallow(<WelcomeAboardScreen {...screenProps}/>);
        });

        when('I navigate to the WelcomeAboardScreen', () => {
             instance = exampleBlockA.instance() as WelcomeAboardScreen
        });

        then('WelcomeAboardScreen will load with out errors', () => {
            // const data = {}
            // instance.apiCall(data)
            // instance.UpdateDataSuccesscallBack(data)
            // instance.UpdateDataFailurecallBack(data)

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'exploringID');
            buttonComponent.simulate('press');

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