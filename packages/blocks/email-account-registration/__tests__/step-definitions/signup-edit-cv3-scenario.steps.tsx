//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import React from "react";

import SignupEditCvScreen3 from "../../src/JobSeeker/SignupEditCvScreen3"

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
            seamanBookData: {}
        }
    }
}

const feature = loadFeature('./__tests__/features/signup-edit-cv3-scenario.feature');

defineFeature(feature, (test) => {


    beforeEach(() => {
        jest.resetModules()
        jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }))
        jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
    });

    test('Edit cv', ({ given, when, then }) => {
        let SignupEditCvScreen3WrapperRegistration: ShallowWrapper;
        let instance: SignupEditCvScreen3;

        given('I am a User attempting to Edit my cv', () => {
            SignupEditCvScreen3WrapperRegistration = shallow(<SignupEditCvScreen3 {...screenProps} />)
            expect(SignupEditCvScreen3WrapperRegistration).toBeTruthy()
        });

        when('I navigate to the Edit cv Screen', () => {
            instance = SignupEditCvScreen3WrapperRegistration.instance() as SignupEditCvScreen3
        });

        then('I can go back with out errors', () => {
            let buttonComponent = SignupEditCvScreen3WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnGoBack');
            buttonComponent.simulate('press')
        });

        then('I can enter course with out error', () => {
            let txtInputComponent = SignupEditCvScreen3WrapperRegistration.find('TextInput[testID="course_0"]');
            txtInputComponent.simulate('changeText', 'bio')
        });

        then('I can enter institute with out error', () => {
            let txtInputComponent = SignupEditCvScreen3WrapperRegistration.find('TextInput[testID="institution_0"]');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter qualification with out error', () => {
            let txtInputComponent = SignupEditCvScreen3WrapperRegistration.find('TextInput[testID="qualification_0"]');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can enter grade with out error', () => {
            let txtInputComponent = SignupEditCvScreen3WrapperRegistration.find('TextInput[testID="grade_0"]');
            txtInputComponent.simulate('changeText', 'asdf')
        });

        then('I can select from date with out error', () => {
            let buttonComponent = SignupEditCvScreen3WrapperRegistration.find('TouchableOpacity[testID="selectFrom_0"]');
            buttonComponent.simulate('press')
        });

        then('I can select to date with out error', () => {
            let buttonComponent = SignupEditCvScreen3WrapperRegistration.find('TouchableOpacity[testID="selectTo_0"]');
            buttonComponent.simulate('press')
        });

        then('Date picker is rendered with out error', () => {
            const mockDate = new Date('2023-08-02')
            let dateTimePickerModal = SignupEditCvScreen3WrapperRegistration.findWhere((node) => node.prop('testID') === 'datePicker');
            dateTimePickerModal.prop('onConfirm')(mockDate);
            dateTimePickerModal.simulate('cancel');
            instance.setState({ dateInputIdentifier: {index: 0, field: 'from'} })
            dateTimePickerModal.prop('onConfirm')(mockDate);
            instance.setState({ dateInputIdentifier: {index: -1, field: 'from'} })
            dateTimePickerModal.prop('onConfirm')(mockDate);
        });

        then('I can select add another with out error', () => {
            let txtInputComponent = SignupEditCvScreen3WrapperRegistration.findWhere((node) => node.prop('testID') === 'addAnother');
            txtInputComponent.simulate('press')
        });

        then('I can select next with out error', () => {
            let txtInputComponent = SignupEditCvScreen3WrapperRegistration.findWhere((node) => node.prop('testID') === 'btnContinue');
            txtInputComponent.simulate('press')
        });

        then('I can leave the screen with out errors', () => {
            let qualificationItem0 = SignupEditCvScreen3WrapperRegistration.findWhere((node) => node.prop('testID') === 'qualificationItem0');
            qualificationItem0.simulate('press')
            qualificationItem0.simulate('press')
            instance.componentWillUnmount();
            expect(SignupEditCvScreen3WrapperRegistration).toBeTruthy();
        });

    });
});
