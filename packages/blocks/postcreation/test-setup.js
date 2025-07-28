// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
  OS: 'macos',
  select: () => null
}));
jest.mock('react-native-image-crop-picker', () => ({
  openPicker: jest.fn().mockImplementation(() => Promise.resolve()),
  openCropper: jest.fn().mockImplementation(() => Promise.resolve()),
}));
jest.mock('rn-range-slider', () => ({}));
jest.mock('react-native-element-dropdown', () => 'MockedDropdown');
jest.mock('react-native-material-dropdown', () => 'MockedDropdown');
jest.mock('react-native-modal-datetime-picker', () => {
  return {
    DateTimePickerModal: jest.fn()
  };
});

jest.mock('@react-native-picker/picker', () => {
  return {
    Picker: jest.fn()
  };
});

jest.mock('react-native-cn-quill', () => {
  return {
    QuillEditor: jest.fn(),
    QuillToolbar: jest.fn()
  };
});

jest.mock('../../framework/src/StorageProvider.ts', () => {
  return {
    getStorageData: jest.fn(),
    setStorageData: jest.fn(),
    removeStorageData: jest.fn()
  }
})

jest.mock('react-native-image-crop-picker', () => {
  return {
    ImagePicker: jest.fn()
  };
});

