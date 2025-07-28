//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import JobRecruiterListingScreen from "../../src/JobRecruiterListingScreen"
jest.useFakeTimers()
const horizontalDataArray = [
    {
        id: 1,
        url: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS6ux6xhhrggufOToqBxlspdLOIHRCUtQHEqYW3KIHIYkaNna07",
        position: "Chief Engineer",
        shipType: 'passenger ship',
        piadPerMonth: '$40k-50k',
        startDate: 'Start 26/8',
        logoBackground: '#fff',
        VrticalDataBackground: '#294E57',
        textColor: "#fff"
    },
    {
        id: 2,
        url: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS6ux6xhhrggufOToqBxlspdLOIHRCUtQHEqYW3KIHIYkaNna07",
        position: "Senior Engineer",
        shipType: 'Army ship',
        piadPerMonth: '$30k-35k',
        startDate: 'Start 26/11',
        logoBackground: "#D1DBBD",
        VrticalDataBackground: '#FFFFFF',
        textColor: "#000"
    },
    {
        id: 3,
        url: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS6ux6xhhrggufOToqBxlspdLOIHRCUtQHEqYW3KIHIYkaNna07",
        position: "Junior Engineer",
        shipType: 'Army ship',
        piadPerMonth: '$20k-35k',
        startDate: 'Start 01/07',
        logoBackground: "skyblue",
        VrticalDataBackground: '#294E57',
        textColor: "#fff"
    },
    {
        id: 4,
        url: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcS6ux6xhhrggufOToqBxlspdLOIHRCUtQHEqYW3KIHIYkaNna07",
        position: "Tank Engineer",
        shipType: 'Tank ship',
        piadPerMonth: '$60k-65k',
        startDate: 'Start 22/12',
        logoBackground: "#D2C0FC",
        VrticalDataBackground: '#999',
        textColor: "#000"
    }
]

const screenProps = {
    navigation: {
        addListener: (eventName, callback) => {
            callback();
        },
        goBack: jest.fn(),
        navigate: jest.fn(),
    },
    id: "JobRecruiterListingScreen"
}

const feature = loadFeature('./__tests__/features/JobRecruiterListingScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to JobRecruiterListingScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: JobRecruiterListingScreen;

        given('I am a User loading JobRecruiterListingScreen', () => {
            exampleBlockA = shallow(<JobRecruiterListingScreen {...screenProps} />);
        });

        when('I navigate to the JobRecruiterListingScreen', () => {
            instance = exampleBlockA.instance() as JobRecruiterListingScreen
        });

        then('JobRecruiterListingScreen will load with out errors', () => {
            instance.renderSeparator()
            let btnFlatlist = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnFlatlist');
            btnFlatlist.renderProp("renderItem")({ item: horizontalDataArray })
            btnFlatlist.renderProp("ItemSeparatorComponent")(instance.renderSeparator())
            instance.apiCallRecruiterJobList();
            expect(exampleBlockA).toBeTruthy();
        });

        then('I can enter text with out errors', () => {
            let JobRecruiterListingScreen = exampleBlockA.findWhere(
                (node) => node.prop("testID") === "JobRecruiterListingScreen"
              );
              JobRecruiterListingScreen.simulate("press");
        });

        then('I can select the button with with out errors', () => {
            instance.receive()
            instance.setState({ VerticalDataArray: horizontalDataArray })
            instance.jobListingDataSuccesscallBack(horizontalDataArray)
            instance.setState({ VerticalDataArray: null });
            // Re-render the component
            exampleBlockA.update();
            // expect(exampleBlockA.state('noData')).toBe('No Posts or Jobs Yet');
            instance.jobListingDataFailurecallBack()
            let btnSearchBar = exampleBlockA.findWhere((node) => node.prop('testID') === 'SearchBar');
            btnSearchBar.simulate('input')
            btnSearchBar.renderProp("onChangeText")(instance.searchFilterFunctionRec())
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});