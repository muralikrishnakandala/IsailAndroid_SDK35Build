// test-setup.js
import { configure } from "enzyme";
import Adapter from "enzyme-adapter-react-16";
jest.mock("react-native-sound", () => ({
  play: jest.fn(),
  pause: jest.fn(),
  isLoaded: jest.fn(),
}));
jest.mock("react-native-document-picker", () => ({
  pick: jest.fn().mockResolvedValue(),
  types: {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/msword",
  },
}));
configure({ adapter: new Adapter() });
