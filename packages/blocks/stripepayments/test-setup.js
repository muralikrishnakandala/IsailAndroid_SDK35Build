// test-setup.js
import "@testing-library/jest-dom";
import "@testing-library/jest-native/extend-expect";

jest.mock("react-native/Libraries/Utilities/Platform", () => ({
  OS: "macos",
  select: () => null,
}));

jest.mock('@stripe/stripe-react-native', () => ({
  useStripe: jest.fn(() => ({
    initPaymentSheet:jest.fn(),
    presentPaymentSheet:jest.fn()
  }))
}))

jest.mock('cleave.js/react', () => {
  return {
    esModule: true,
    default: require('./mocks__/cleave.js/react').default,
  };
});
