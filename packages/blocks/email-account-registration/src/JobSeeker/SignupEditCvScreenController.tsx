//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";

// Customizable Area Start

// Customizable Area End

export const configJSON = require("../config");

export interface Props {
  navigation: any
  id: string
  // Customizable Area Start
  // Customizable Area End
}

interface S {
  // Customizable Area Start
  timeout: any;
  avilable: boolean,
  notAvailable: boolean,
  yourSkill: Array<object>,
  workExperience: Array<object>
  // Customizable Area End
}

interface SS {
  id: any;
  // Customizable Area Start
  // Customizable Area End
}

export default class SignupEditCvScreenController extends BlockComponent<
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
      timeout: 3000,
      avilable: false,
      notAvailable: false,
      yourSkill: [
        { name: "Combat Skills" },
        { name: "Data Analytics" },
        { name: "Engineering" },
        { name: "Mechanical Engineering" },
        [
        
          { addmore: "add more" }
        ],
      ],

      workExperience: [

        {
          name: "Passenger Ship",
          designation: "Chief Engineer",
          discription: "Lorem ipsum dolor sit amet consectetur. In lectus dict umst dictumst facilisis curabitur. Viverra tellus pellen tesque malesuada aenean vestibulum amet.",
          date: "Feb 2019 - Mar 2020"
        },
        {
          name: "Passenger Ship",
          designation: "Chief Engineer",
          discription: "Lorem ipsum dolor sit amet consectetur. In lectus dict umst dictumst facilisis curabitur. Viverra tellus pellen tesque malesuada aenean vestibulum amet.",
          date: "Feb 2019 - Mar 2020"
        }
      ]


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
    // Customizable Area Start
 
    // Customizable Area End
  }

  // Customizable Area Start

  // Customizable Area End
}