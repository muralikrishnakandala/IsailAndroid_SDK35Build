//@ts-nocheck
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import StatisticsScreen from "../../src/Recruiter/StatisticsScreen"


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
    id: "StatisticsScreen"
}

const feature = loadFeature('./__tests__/features/StatisticsScreen-scenario.feature');

defineFeature(feature, (test) => {

    test('User navigates to StatisticsScreen', ({ given, when, then }) => {
        let exampleBlockA: ShallowWrapper;
        let instance: StatisticsScreen;

        given('I am a User loading StatisticsScreen', () => {
            exampleBlockA = shallow(<StatisticsScreen {...screenProps} />);
        });

        when('I navigate to the StatisticsScreen', () => {
            instance = exampleBlockA.instance() as StatisticsScreen
        });

        then('I can go back with out errors', () => {
            let btnGoBack = exampleBlockA.findWhere((node) => node.prop("testID") === "btnGoBack");
            const data = {"monthly_clicked_count": {"April": 0, "August": 0, "December": 0, "February": 0, "January": 0, "July": 0, "June": 0, "March": 0, "May": 0, "November": 0, "October": 0, "September": 0}, "monthly_viewed_count": {"April": 0, "August": 0, "December": 85, "February": 0, "January": 0, "July": 0, "June": 0, "March": 0, "May": 0, "November": 0, "October": 0, "September": 0}, "total_clicked_in_this_year": 0, "total_viewed_in_this_year": 85}
            const data2 = {"monthly_clicked_count": {"April": 0, "August": 0, "December": 0, "February": 120, "January": 0, "July": 0, "June": 0, "March": 0, "May": 0, "November": 0, "October": 0, "September": 0}, "monthly_viewed_count": {"April": 0, "August": 0, "December": 85, "February": 0, "January": 0, "July": 0, "June": 0, "March": 0, "May": 0, "November": 0, "October": 0, "September": 0}, "total_clicked_in_this_year": 0, "total_viewed_in_this_year": 85}
            const data3 = {"monthly_clicked_count": {"April": 0, "August": 0, "December": 0, "February": 120, "January": 0, "July": 0, "June": 0, "March": 0, "May": 0, "November": 0, "October": 0, "September": 0}, "monthly_viewed_count": {"April": 0, "August": 0, "December": 85, "February": 0, "January": 0, "July": 0, "June": 0, "March": 0, "May": 0, "November": 0, "October": 0, "September": 0}, "total_clicked_in_this_year": -1, "total_viewed_in_this_year": 85}
           
            btnGoBack.simulate('press')
            const statisticsApiMessage = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
              );
        
                statisticsApiMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                statisticsApiMessage.messageId
              );
        
                statisticsApiMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                data
              );
              
       
              instance.getStatisticsApiCallId =  statisticsApiMessage.messageId;
              
              runEngine.sendMessage("Unit Test",    statisticsApiMessage);
              instance.getStatisticsSuccessCallBack(data)

              const statisticsApiMessage2 = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
              );
                statisticsApiMessage2.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                statisticsApiMessage2.messageId
              );
        
                statisticsApiMessage2.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                data2
              );
              instance.getStatisticsApiCallId =  statisticsApiMessage2.messageId;
              runEngine.sendMessage("Unit Test",    statisticsApiMessage2);
              instance.getStatisticsSuccessCallBack(data2)


              const statisticsApiMessage3 = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
              );
                statisticsApiMessage3.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                statisticsApiMessage3.messageId
              );
        
                statisticsApiMessage3.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                data3
              );

                statisticsApiMessage3.addData(
                getName(MessageEnum.RestAPIRequestBodyMessage),
                JSON.stringify(body)
            );


              instance.getStatisticsApiCallId =  statisticsApiMessage3.messageId;
              runEngine.sendMessage("Unit Test",    statisticsApiMessage3);
              instance.getStatisticsSuccessCallBack(data3)

              let errorStatisticsApiMessage = new Message(
                getName(MessageEnum.RestAPIResponceMessage)
              );
        
                errorStatisticsApiMessage.addData(
                getName(MessageEnum.RestAPIResponceDataMessage),
                errorStatisticsApiMessage.messageId
              );
        
                errorStatisticsApiMessage.addData(
                getName(MessageEnum.RestAPIResponceSuccessMessage),
                {
                    ...data,
                    errors:true
                }
              );
              
       
              instance.getStatisticsApiCallId =  errorStatisticsApiMessage.messageId;
              
              runEngine.sendMessage("Unit Test",    errorStatisticsApiMessage);

              instance.getStatisticsFailCallBack(data)
              
        });

        then('I can leave the screen with out errors', () => {
            instance.componentWillUnmount()
            instance.renderStatisticsHeader();
            instance.renderGraph()
            instance.renderStatisticData()
            expect(exampleBlockA).toBeTruthy();
        });
    });
});
