import { defineFeature, loadFeature} from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import {runEngine} from '../../../../framework/src/RunEngine'
import {Message} from "../../../../framework/src/Message"

import MessageEnum, {getName} from "../../../../framework/src/Messages/MessageEnum"; 
import React from "react";
import Joblisting from "../../src/Joblisting"
const navigation = require("react-navigation")

const screenProps = {
    navigation: navigation,
    id: "Joblisting"
  }

const feature = loadFeature('./__tests__/features/joblisting-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' }}));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to joblisting', ({ given, when, then }) => {
        let exampleBlockA:ShallowWrapper;
        let instance:Joblisting; 

        given('I am a User loading joblisting', () => {
            exampleBlockA = shallow(<Joblisting {...screenProps}/>);
        });

        when('I navigate to the joblisting', () => {
             instance = exampleBlockA.instance() as Joblisting
        });

        then('joblisting will load with out errors', () => {
            let btnShowHide = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnShowHide');
                btnShowHide.simulate('press')
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            let textInputComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'txtInput');
            textInputComponent.simulate('changeText', 'hello@aol.com');
        });

        then('I can select the button with with out errors', () => {
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnExample');
            buttonComponent.simulate('press');
            expect(instance.state.txtSavedValue).toEqual("hello@aol.com");
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });


});
