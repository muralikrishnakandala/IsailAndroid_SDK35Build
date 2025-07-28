// test-setup.js
import { configure } from 'enzyme';
import Adapter from 'enzyme-adapter-react-16';
import { Alert } from 'react-native';

configure({ adapter: new Adapter() });

jest.mock('react-native/Libraries/Utilities/Platform', () => ({
    OS: 'macos',
    select: () => null
}));
jest.mock('react-native-image-crop-picker', () => ({
    openPicker: mockOpenPicker,
    openCropper: jest.fn().mockImplementation(() => Promise.resolve()),
    openCamera:mockOpenPicker,
}));

const mockOpenPicker = jest.fn(() => {
    return new Promise((resolve, reject) => {
      const image = {
        path: '/path/to/image',
        mime: 'image/jpeg',
        filename: 'image.jpg',
      };
      resolve(image);
    });
  });

jest.mock('react-native-element-dropdown', () => ({
    openPicker: jest.fn().mockImplementation(() => Promise.resolve()),
    openCropper: jest.fn().mockImplementation(() => Promise.resolve()),
}));

jest.mock('@react-native-firebase/messaging', () => {
    return () => ({
        getToken: jest.fn(),
        registerDeviceForRemoteMessages: jest.fn()
    });
});

jest.mock('../../../node_modules/@react-native-community/async-storage-backend-legacy/src/index.ts', () => {
    return {
        getStorageData: jest.fn(() => {
            return new Promise((resolve, reject) => {
                resolve(null);
            });
        }),
        setStorageData: jest.fn(),
        removeStorageData: jest.fn()
    }
})

jest.mock('../../framework/src/StorageProvider.ts', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn(),
        removeStorageData: jest.fn()
    }
})

jest.mock('../../framework/src/Utilities.ts', () => {
    return {
        getStorageData: jest.fn(),
        setStorageData: jest.fn(),
        removeStorageData: jest.fn()
    }
})

jest.mock('react-native-paper', () => ({
    RadioButton: jest.fn()
}));

jest.mock('react-native-vector-icons/Feather', () => {
    const MockFeather = jest.fn().mockReturnValue(null); 
    
    MockFeather.getImageSource = jest.fn().mockReturnValue(Promise.resolve(null)); 
    return MockFeather; 
});

jest.mock("react-native-modal-datetime-picker", () => {
    const MockDateTimePickerModal = jest.fn().mockReturnValue(null); 

    MockDateTimePickerModal.isVisible = jest.fn().mockReturnValue(false); 
    
    return MockDateTimePickerModal;
  });

  jest.mock('react-native-vector-icons/AntDesign', () => {
    const MockAntDesign = jest.fn().mockReturnValue(null); 
    MockAntDesign.getImageSource = jest.fn().mockReturnValue(Promise.resolve(null)); 
    return MockAntDesign; 
  });

  jest.mock('react-native-snap-carousel', () => {
  
    const MockCarousel = jest.fn().mockReturnValue(null); 
    const MockPagination = jest.fn().mockReturnValue(null); 
    
    return {
      __esModule: true, 
      default: MockCarousel, 
      Pagination: MockPagination, 
    };
  });

  jest.mock('react-native-vector-icons/MaterialIcons', () => {
    const MockMaterialIcons = jest.fn().mockReturnValue(null); 
    
    MockMaterialIcons.getImageSource = jest.fn().mockReturnValue(Promise.resolve(null)); 

    return MockMaterialIcons; 
  });

jest.mock('react-native-vector-icons/FontAwesome', () => {
    
    const MockIcon = jest.fn().mockReturnValue(null); 
    
    MockIcon.getImageSource = jest.fn().mockReturnValue(Promise.resolve(null)); 
    return MockIcon; 
  });

  jest.mock('react-native-modal', () => {
    const MockModal = jest.fn().mockReturnValue(null); 
    
    MockModal.isVisible = false; 
    
    return MockModal; 
  });

  jest.mock('react-native-document-picker', () => ({
    pickSingle:jest.fn(() => {
      return new Promise((resolve, reject) => {
        const pickerResult = {
          type: 'certificate/type',
          uri: 'certificate/uri',
          name: 'certificate.name',
        };
        resolve(pickerResult);
      });
    }),
    types : {
      pdf:'application/pdf'
    }

  }));

  jest.mock("react-native-fs", () => {
    const RNFS = {
      downloadFile:jest.fn().mockImplementation(() => Promise.resolve({ uri: "filepath", path: "test", })).mockImplementationOnce(() => Promise.Reject({ uri: "filepath", path: "test", })),
        DocumentDirectoryPath: jest.fn().mockImplementation(() => Promise.resolve({ uri: "filepath", path: "test", }))
    }
    return RNFS
  })
  jest.mock('react-native/Libraries/Alert/Alert', () => ({ alert: jest.fn() }));
 

  
