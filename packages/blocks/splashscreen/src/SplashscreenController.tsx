import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import MessageEnum, {
  getName
} from "../../../framework/src/Messages/MessageEnum";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import { getStorageData, removeStorageData } from "../../../framework/src/Utilities";
// Customizable Area End

export const configJSON = require("./config");

export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class SplashscreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: configJSON.timeout
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [];
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async receive(from: string, message: Message) {
    // Customizable Area Start
    // Customizable Area End
  }

  async componentDidMount() {
    super.componentDidMount();
    // Customizable Area Start
     removeStorageData("CVData");
    setTimeout(() => {
      this.goToHome();
    }, this.state.timeout);
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  async goToHome() {
    const userType = await getStorageData("userType");
    const screenName = await getStorageData("screenName");
    const isLoggedIn = await getStorageData("isLoggedIn");

    if (this.state.timeout > 0) {
      if (isLoggedIn) {
        if (userType === "oppurtunity") {
          this.props.navigation.navigate("BottomTabNavigatorScreen");
        } else {
          this.props.navigation.navigate("BottomTabScreenRecruiter");
        }
      } else {
        if (screenName !== null) {
          this.props.navigation.navigate(screenName);
        } else {
          this.props.navigation.navigate("OnboardingScreen");
        }
      }
    }
  }
  // Customizable Area End
}
