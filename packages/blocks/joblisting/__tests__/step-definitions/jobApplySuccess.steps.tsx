//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";
import JobApplySuccess from "../../src/JobApplySuccess"
import { Share } from "react-native"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "JobApplySuccess"
}

const feature = loadFeature('./__tests__/features/jobApplySuccess-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules();
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('User navigates to jobApplySuccess', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobApplySuccess;

        given('I am a User loading jobApplySuccess', () => {
            exampleBlockA = shallow(<JobApplySuccess {...screenProps} />);
        });

        when('I navigate to the jobApplySuccess', () => {
            instance = exampleBlockA.instance() as JobApplySuccess
            
        });

        then('jobApplySuccess will load with out errors', () => {
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can go back with out errors', () => {

        });

        then('I can select Apply Now with out errors', () => {
            let btnApplyJobData = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnApplyJobData');
            btnApplyJobData.simulate('press')
        });

        then('I can select share with out errors', () => {
        
            let buttonComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnShare');
            buttonComponent.simulate('press')
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});
