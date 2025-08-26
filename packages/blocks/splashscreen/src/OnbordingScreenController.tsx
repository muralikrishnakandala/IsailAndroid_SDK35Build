//@ts-nocheck
import { IBlock } from "../../../framework/src/IBlock";
import { Message } from "../../../framework/src/Message";
import { BlockComponent } from "../../../framework/src/BlockComponent";
import { runEngine } from "../../../framework/src/RunEngine";

// Customizable Area Start
import { BackHandler } from "react-native";
import { removeStorageData } from "../../../framework/src/Utilities";
// Customizable Area End
export const configJSON = require("./config.js");
export interface Props {
  navigation: any;
  id: string;
  // Customizable Area Start
  route: any;
  // Customizable Area End
}
interface S {
  // Customizable Area Start
  timeout: any;
  opportunity: boolean;
  recruiting: boolean;
  jobType: string;
  // Customizable Area End
}
interface SS {
  id: any;
  // Customizable Area Start

  // Customizable Area End
}
export default class OnboardingScreenController extends BlockComponent<
  Props,
  S,
  SS
> {
  // Customizable Area Start
  backHandler:any;
  // Customizable Area End
  constructor(props: Props) {
    super(props);
    this.receive = this.receive.bind(this);
    this.state = {
      // Customizable Area Start
      timeout: 3000,
      opportunity: true,
      recruiting: false,
      jobType: ""
      // Customizable Area End
    };
    // Customizable Area Start
    this.subScribedMessages = [];
    // Customizable Area End
    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }
  async receive(from: string, message: Message) {
    // Customizable Area Start
    runEngine.debugLog("Message Recived", message);
    // Customizable Area End
  }
  async componentDidMount() {
    // Customizable Area Start
    removeStorageData("CVData");
    this.setState({ jobType: "oppurtunity" });
    setTimeout(() => { }, this.state.timeout);
    this.backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      this.handleBackPress
    );
    // Customizable Area End
  }
  async componentWillUnmount(): Promise<void> {
    this.backHandler.remove();
  }
  handleBackPress = () => {
      return true; 
  };
  // Customizable Area Start
  chooseOpportunity = () => {
    this.setState({
      opportunity: true,
      recruiting: false,
      jobType: "oppurtunity"
    });
  };
  chooseRecruter = () => {
    this.setState({
      opportunity: false,
      recruiting: true,
      jobType: "recruiter"
    });
  };
  selectRecruter = () => {
    this.setState({
      opportunity: false,
      recruiting: true,
      jobType: "recruiter"
    });
  };
  selectOpportunity = () => {
    this.setState({
      opportunity: true,
      recruiting: false,
      jobType: "oppurtunity"
    });
  };


  /*istanbul ignore next*/
  buttonContinue = () => {
    console.log(this.state.jobType,"jebfhjebfhjbehfbjethis.state.jobType")
    this.props.navigation.navigate("LoginScreen", {
      type: this.state.jobType
    });
  };

  // Customizable Area End
}
