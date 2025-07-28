//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen4 from "../../src/JobSeeker/SignupEditCvScreen6"

const screenProps = {
    navigation: {
        goBack: jest.fn(),
        navigate: jest.fn(),
        addListener: jest.fn((event, callback) => {
            if (event === 'focus') {
                callback(); // Simulate focus event
            }
        })
    },
    id: "asdf",
    route: {
        params: {
            profileData: {},
            passPortAndVisaData: {},
            seamanBookData: {},
            professionalQualificationData: {},

        }
    }
}

const feature = loadFeature('./__tests__/features/signup-edit-cv6-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Edit cv', ({ given, when, then }) => {
        let SignupEditCvScreen4WrapperRegistration: ShallowWrapper;
        let instance: SignupEditCvScreen4;

        given('I am a User attempting to Edit my cv', () => {
            SignupEditCvScreen4WrapperRegistration = shallow(<SignupEditCvScreen4 {...screenProps} />)
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Edit cv Screen', () => {
            instance = SignupEditCvScreen4WrapperRegistration.instance() as SignupEditCvScreen4
        });

        then('I can go back with out errors', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
        });

        then('I can enter company with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'company');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter vesselName with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'vesselName');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter vesselType with out error', () => {
            // let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'vesselType');
            // txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter vesselDmt with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'vesselDmt');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter vesselImo with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'vesselImo');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter vesselPosition with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'vesselPosition');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can select from date with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'selectFrom');
            buttonComponent.simulate('press')
        });

        then('I can select to date with out error', () => {
            let buttonComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'selectTo');
            buttonComponent.simulate('press')
        });

        then('Date picker is rendered with out error', () => {
            const mockDate = new Date('2023-08-02')
            let dateTimePickerModal = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            instance.setState({ dateInputIdentifier: 'servicePeriodFrom' })
            dateTimePickerModal.prop('onConfirm')(mockDate);
        });

        then('I can select add another with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'addAnother');
            txtInputComponent.simulate('press')
        });

        then('I can select next with out error', () => {
            let txtInputComponent = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            txtInputComponent.simulate('press')
        });

        then('I can leave the screen with out errors', () => {
            let workItem0 = SignupEditCvScreen4WrapperRegistration.findWhere((node) => node.prop('testID') === 'workItem0');
            workItem0.simulate('press')
            workItem0.simulate('press')
            instance.componentWillUnmount();
            expect(SignupEditCvScreen4WrapperRegistration).toBeTruthy();
        });

    });
});
