
import { defineFeature, loadFeature } from "jest-cucumber"
import { shallow, ShallowWrapper } from 'enzyme'

import * as helpers from '../../../../framework/src/Helpers'
import { runEngine } from '../../../../framework/src/RunEngine'
import { Message } from "../../../../framework/src/Message"

import MessageEnum, { getName } from "../../../../framework/src/Messages/MessageEnum";
import React from "react";
import SearchScreen from "../../src/searchScreen"
jest.useFakeTimers()

const screenProps = {
  navigation: {
    goBack: jest.fn(),
    navigate: jest.fn(),
  },
  id: "SearchScreen"
}
const ResponceApi = {
  "data": [
    {
      "id": "1",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": []
      }
    },
    {
      "id": "2",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 2,
        "months_off_board": null,
        "industry": "Software",
        "vessel_type": "444",
        "location": "Mumbai",
        "starting_condition": "Immediately",
        "job_description": "Great job for good software devs",
        "responsibilities": "Code Writing",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "3"
        ],
        "categories": []
      }
    },
    {
      "id": "3",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 2,
        "months_off_board": null,
        "industry": "Software",
        "vessel_type": "444",
        "location": "Mumbai",
        "starting_condition": "Immediately",
        "job_description": "Great job for good software devs",
        "responsibilities": "Code Writing",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "3"
        ],
        "categories": [
          {
            "name": "Higher Education",
            "sub_categories": []
          },
          {
            "name": "K12",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "4",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "5",
      "type": "joblisting",
      "attributes": {
        "job_title": "Software dev",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "6",
      "type": "joblisting",
      "attributes": {
        "job_title": "web designing",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "7",
      "type": "joblisting",
      "attributes": {
        "job_title": "web designing",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "444",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    },
    {
      "id": "8",
      "type": "joblisting",
      "attributes": {
        "job_title": "web designing",
        "position_location": "abc",
        "salary_range": 560000,
        "duration_of_position": "Temporary",
        "months_on_board": 12,
        "months_off_board": null,
        "industry": "software",
        "vessel_type": "Passenger Ship",
        "location": "chandigarh",
        "starting_condition": "imidiate",
        "job_description": "abc",
        "responsibilities": "front end developer",
        "required_certifications": [
          "abc",
          "123"
        ],
        "positions": [
          "abc"
        ],
        "categories": [
          {
            "name": "K12",
            "sub_categories": []
          },
          {
            "name": "Higher Education",
            "sub_categories": []
          }
        ]
      }
    }
  ]
}

const feature = loadFeature('./__tests__/features/searchScreen-scenario.feature');

defineFeature(feature, (test) => {


  beforeEach(() => {
    jest.resetModules();
    jest.doMock('react-native', () => ({ Platform: { OS: 'web' } }));
    jest.spyOn(helpers, 'getOS').mockImplementation(() => 'web');
  });

  const minSalary = 50000;
  const maxSalary = 100000;
  const handleSalaryRangeChangeMock = jest.fn();
  test('User navigates to SearchScreen', ({ given, when, then }) => {
    let exampleBlockA: ShallowWrapper;
    let instance: SearchScreen;

    given('I am a User loading SearchScreen', () => {
      exampleBlockA = shallow(<SearchScreen {...screenProps}  
      />);
    });

    when('I navigate to the SearchScreen', () => {
      instance = exampleBlockA.instance() as SearchScreen
    });

    then('SearchScreen will load with out errors', () => {
      instance.renderSeparator()
      let btnFlatlist = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnFlatlist');
      btnFlatlist.renderProp("renderItem")({ item: instance.state.VerticalDataArray })
      
      btnFlatlist.renderProp("ListFooterComponent")()
      btnFlatlist.renderProp("ItemSeparatorComponent")(instance.renderSeparator())
      btnFlatlist.renderProp("onEndReached")()
      btnFlatlist.renderProp("ListFooterComponent")()
      
      expect(exampleBlockA).toBeTruthy();
    });

    then('I can enter text with out errors', () => {
      // instance.apiCall()
      const VerticalDataArray = ResponceApi.data
      instance.setState({ VerticalDataArray: VerticalDataArray })
      instance.UpdateDataSuccesscallBack({
        joblistings:{
          data:[]
        }
      })
    
      const filterData = ResponceApi.data
      instance.setState({ filterData: filterData })
      instance.FilterDataSuccesscallBack(filterData)
      let btnSearchBar = exampleBlockA.findWhere((node) => node.prop('testID') === 'SearchBar');
      btnSearchBar.simulate('input')
     
      let btnFlatlist1 = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnFlatlist1');
      btnFlatlist1.renderProp("renderItem")({ item: instance.state.horizontalFilters })
      btnFlatlist1.props().keyExtractor({ id: "1" });
    });

    then('I can open or close filters bottom sheet with out errors', () => {
      const modalRefMock = {
        current: {
          open: jest.fn(), // Mocking the open method
          close: jest.fn(), // Mocking the close method
        },
      };

      instance.modalRef = modalRefMock;
      instance.openActionSheet();
      expect(modalRefMock.current.open).toHaveBeenCalled();

      instance.modalRef = modalRefMock;
      instance.closeActionSheet();
      expect(modalRefMock.current.close).toHaveBeenCalled();

    });

    then('Filters list is rendered with out errors', () => {
      const item = {
        type: 'Position Level',
        filters: [
          { key: 1, name: 'Senior Level' },
          { key: 2, name: 'Entry Level' },
          { key: 3, name: 'Mid Level' },
          { key: 4, name: 'Manager Level' },
        ],
        selectedFilter: null,
      };
      const fieldType = "Position Level";
      let keyValue = 1
      // let flatList = exampleBlockA.find('[testID="filtersList"]').at(0);
      // flatList.renderProp("renderItem")({ item, fieldType });
      // flatList.renderProp("keyExtractor")({ keyValue });

      const item1 = {
        type: 'Position Level',
        filters: [
          { key: 1, name: 'Senior Level' },
          { key: 2, name: 'Entry Level' },
          { key: 3, name: 'Mid Level' },
          { key: 4, name: 'Manager Level' },
        ],
        selectedFilter: { key: 3, name: 'Mid Level' },
      };

      let flatList1 = exampleBlockA.find('[testID="filtersList"]').at(1);
      // flatList1.renderProp("renderItem")({ item1, fieldType });

      // flatList.props().keyExtractor({ id: 3 });

      // flatList.simulate("press");
    });

    then('I can select apply filters with out errors', () => {
      let btnComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnApplyFilters');
      btnComponent.simulate('press')
    });

    then('I can reset filters with out errors', () => {
      let btnComponent = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnReset');
      btnComponent.simulate('press')
      instance.openActionSheet();
      instance.closeActionSheet();
      // instance.applyFilterSuccesscallBack();
      // instance.applyFilterFailurecallBack()

      let btnFlatlist = exampleBlockA.findWhere((node) => node.prop('testID') === 'btnFlatlist');
      btnFlatlist.renderProp("renderItem")({ item: ResponceApi })

      let modalVisible = exampleBlockA.findWhere((node) => node.prop('testID') === 'modalVisible');
      modalVisible.simulate('press')
      modalVisible.renderProp("onRequestClose")(instance.setState({ modalVisible: false }));
      expect(exampleBlockA.state('modalVisible')).toBe(false);
      let searchBar = exampleBlockA.findWhere((node) => node.prop('testID') === 'SearchBar');
      searchBar.props().onChangeText("abc")
      
      const filterType = "Position Level";
      instance.handleFilterChange(filterType, "test")
      let minPrice = 0
      let maxPrice = 100
      instance.handleSalaryRangeChange(minPrice, maxPrice)
      const responce = {
        data: "hello"
      }
      const VerticalDataArray = responce.data
      instance.setState({ VerticalDataArray: VerticalDataArray })
      const filterData1 = responce.data
      instance.setState({ filterData: filterData1 })
      instance.sortJobListingData("created_at")
    });

    then('I can leave the screen with out errors', () => {
      instance.componentWillUnmount()
      expect(exampleBlockA).toBeTruthy();
    });
  });


});
