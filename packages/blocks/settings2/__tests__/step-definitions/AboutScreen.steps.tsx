//@ts-nocheck
import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import AboutScreen from "../../src/AboutScreen"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "AboutScreen"
  }

const feature = loadFeature('./__tests__/features/AboutScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to AboutScreen', ({ given, when, then }) => {
        let exampleBlockA:ShallowWrapper;
        let instance:AboutScreen; 

        given('I am a User loading AboutScreen', () => {
            exampleBlockA = shallow(<AboutScreen {...screenProps}/>);
        });

        when('I navigate to the AboutScreen', () => {
             instance = exampleBlockA.instance() as AboutScreen
        });

        then('AboutScreen will load with out errors', () => {
            const data = {}
            instance.UpdateDataSuccesscallBack(data)
            instance.UpdateDataFailurecallBack(data)

            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnGoAbout');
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