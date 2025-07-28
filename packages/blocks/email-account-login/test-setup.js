// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });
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

jest.mock('@react-native-firebase/messaging', () => {
    return () => ({
        getToken: jest.fn(),
        registerDeviceForRemoteMessages: jest.fn()
    });
});