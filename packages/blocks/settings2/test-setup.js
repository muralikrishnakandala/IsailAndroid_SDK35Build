// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
  OS: 'ios',
  select: () => null
}));

jest.mock('react-native-modern-datepicker', () => {
  const MockDatePicker = (props) => {
    const { onMonthYearChange } = props;

    const selectDate = (selectedDate) => {
      onMonthYearChange(selectedDate);
    };

    return (
      <div
        data-testid="DatePicker1"
        onClick={() => selectDate('2025 08')}
        style={props.style}
      />
    );
  };

  return {
    DatePicker: MockDatePicker
  };
});

jest.mock('react-native-fs', () => ({}))

jest.mock('react-native-gifted-charts', () => {
  return {
    LineChart: jest.fn()
  }
})

jest.mock('react-native-vector-icons/Feather', () => {
  return {
    Feather: jest.fn()
  }
})

jest.mock('../../../node_modules/@react-native-community/async-storage-backend-legacy/src/index.ts', () => {
  return {
    getStorageData: jest.fn(),
    setStorageData: jest.fn()
  }
})

jest.mock("../../framework/src/StorageProvider", () => {
  let store = {}
  return {
    set: function (key, value) {
      store[key] = value.toString();
    },
    get: function (key) {
      return store[key];
    },
    remove: function (key) {
      delete store[key];
    },
  };
});

jest.mock('react-native-vector-icons/Entypo', () => {
  return {
    Entypo: jest.fn()
  };
});

jest.mock('react-native-image-crop-picker', () => {
  return {
    ImagePicker: jest.fn()
  };
});

jest.mock('react-native-snap-carousel', () => {
  return {
    Carousel: jest.fn(),
    Pagination: jest.fn()
  };
});

jest.mock('react-native-vector-icons/FontAwesome', () => {
  return {
    Icon: jest.fn()
  };
});

jest.mock('react-native-permissions', () => {
  return {
    PERMISSIONS: jest.fn()
  };
});