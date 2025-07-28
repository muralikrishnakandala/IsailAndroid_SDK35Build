// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));

jest.mock('react-native-modal-datetime-picker', () => ({
    DateTimePickerModal: jest.fn().mockImplementation(() => Promise.resolve())
}));

jest.mock('../../../node_modules/@react-native-community/async-storage-backend-legacy/src/index.ts', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn()
    }
}) 
jest.mock('../../framework/src/StorageProvider.ts', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn()
    }
})

jest.mock('react-native/Libraries/Alert/Alert', () => ({
    alert: jest.fn(),
  }));
  
  jest.mock('@react-navigation/native', () => ({
    ...jest.requireActual('@react-navigation/native'),
    useNavigation: jest.fn(),
    CommonActions: {
      reset: jest.fn(),
    },
  }));