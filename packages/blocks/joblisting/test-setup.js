// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';

configure({ adapter: new Adapter() });
jest.mock("../../framework/src/StorageProvider", () => {
  let store = {}
  return {
    set: function(key, value) {
      store[key] = value.toString();
    },
    get: function(key) {
      return store[key];
    },
    remove: function(key) {
      delete store[key];
    },
  };
});
jest.mock('react-native/Libraries/Utilities/Platform', () => ({
  OS: 'macos',
  select: () => null
}));
jest.mock('react-native-image-crop-picker', () => ({
  openPicker: jest.fn().mockImplementation(() => Promise.resolve()),
  openCropper: jest.fn().mockImplementation(() => Promise.resolve()),
}));

jest.mock('rn-range-slider', () => ({}));

jest.mock('react-native-fs', () => ({}));
jest.mock('react-native-element-dropdown', () => 'MockedDropdown');
jest.mock('react-native-material-dropdown', () => 'MockedDropdown');

jest.mock('@react-native-firebase/messaging', () => ({

}));
export const setupModulesMock = (() => {
  jest.mock('@react-native-firebase/dynamic-links', () => {
    return () => ({
      buildShortLink: jest.fn(),
      buildLink: jest.fn()
    });
  });
  jest.mock('react-native-elements', () => {
    return {
      SearchBar: jest.fn()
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

  jest.mock('react-native-vector-icons/Fontisto', () => {
    return {
      Fontisto: jest.fn()
    };
  });
  jest.mock('react-native-vector-icons/MaterialIcons', () => {
    return {
      materialIcons: jest.fn()
    };
  });
  jest.mock('react-native-vector-icons/Feather', () => {
    return {
      Feather: jest.fn()
    };
  });
  jest.mock('react-native-modal-datetime-picker', () => {
    return {
      DateTimePickerModal: jest.fn()
    };
  });
  jest.mock('react-native-element-dropdown', () => {
    return {
      Dropdown: jest.fn()
    };
  });
  jest.mock('react-native-permissions', () => {
    return {
      PERMISSIONS: jest.fn()
    };
  });
  jest.mock('react-native-vector-icons/FontAwesome', () => {
    return {
      FontAwesome: jest.fn()
    };
  });
  jest.mock('react-native-vector-icons/Entypo', () => {
    return {
      Entypo: jest.fn()
    };
  })
  jest.mock('react-native-vector-icons/AntDesign', () => {
    return {
      AntDesign: jest.fn()
    };
  })
})();

jest.mock('react-native-document-picker', () => ({
  pickSingle:jest.fn(() => {
    return new Promise((resolve, reject) => {
      const pickerResult = {
        type: 'application/pdf',
        uri: 'file://path/to/your/certificate.pdf',
        name: 'certificate.pdf',
      };
      resolve(pickerResult);
    });
  }),
  types : {
    pdf:'application/pdf'
  }

}));

jest.mock('react-native-image-crop-picker', () => {
  return {
    ImagePicker: jest.fn()
  };
});
 

