//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import { getStorageData ,setStorageData} from "../../../../framework/src/Utilities";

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
  workExperience: Array<any>;
  pickDate: boolean,
  dateInputIdentifier: any,
  errors: {
    [index: number]: {
      company: string;
      vessel_name: string;
      vessel_type: string;
      vessel_dwt: string;
      vessel_position:string;
      start_date: string;
      end_date: string;
    }
  };
  vesselList: any[],
  deletedIndexes: any;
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
  _unsubscribeEditCV6: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      workExperience: [
        {
          company: "",
          vessel_name: "",
          vessel_type: "",
          vessel_dwt: "",
          vessel_imo: "",
          vessel_position: "",
          start_date: "",
          end_date: "",
        }
      ],
      pickDate: false,
      dateInputIdentifier: {
        index: -1,
        field: ""
      },
      errors: [{}],
      vesselList: [
        { label: "ASPHALT / BITUMEN Tanker", value: "ASPHALT / BITUMEN Tanker" },
        { label: "Bulk Carrier", value: "Bulk Carrier" },
        { label: "Chemical Tanker", value: "Chemical Tanker" },
        { label: "Container", value: "Container" },
        { label: "GEN Cargo / Multi-Purpose Vessel", value: "GEN Cargo / Multi-Purpose Vessel" },
        { label: "LNG Carrier", value: "LNG Carrier" },
        { label: "LPG Carrier", value: "LPG Carrier" },
        { label: "Offshore Vessel", value: "Offshore Vessel" },
        { label: "Oil / Chemical Tanker", value: "Oil / Chemical Tanker" },
        { label: "Oil Tanker - Barge", value: "Oil Tanker - Barge" },
        { label: "Oil Tanker", value: "Oil Tanker" },
        { label: "Other", value: "Other" },
        { label: "Supply Vessel / Tug Boat / AHTS", value: "Supply Vessel / Tug Boat / AHTS" }
      ],
      deletedIndexes: [],
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [];
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  async receive(from: "", message: Message) {
    // Customizable Area Start
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getFormDataEditCV6()
    this._unsubscribeEditCV6 = this.props.navigation.addListener("focus", () => {
      this.getFormDataEditCV6();
    })
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  getFormDataEditCV6 = async () => {
    const preFillExperiencesData = await getStorageData("CVData")
    if (preFillExperiencesData) {
      console.log(preFillExperiencesData,"preFillExperiencesData")
      this.fillUpExperiencesForm(JSON.parse(preFillExperiencesData))
    }
  }

  /* istanbul ignore next */
  fillUpExperiencesForm = (preFillExperiencesData) => {
    const workExperience = preFillExperiencesData.data.data.attributes.work_experiences
    workExperience.length !== 0 && this.setState({ workExperience })
  }

  addAnotherWorkExpView = () => {
    const newWorkExpList = [...this.state.workExperience, {
      company: "",
      vessel_name: "",
      vessel_type: "",
      vessel_dwt: "",
      vessel_imo: "",
      vessel_position: "",
      start_date: "",
      end_date: "",
    }]
    this.setState({ workExperience: newWorkExpList });
    this.saveExperienceStorage(newWorkExpList)
  }

  updateWorkExperienceField = (index, field, value) => {
    const workExperience = [...this.state.workExperience];
    const experienceToUpdate = workExperience[index];
    experienceToUpdate[field] = value;
    this.setState({ workExperience });
    this.saveExperienceStorage(workExperience)
  }
  /* istanbul ignore next */
  validateConditions(q, index, currentErrors) {

    if (!q.company) {
      currentErrors[index].company = "Company is required.";
    }
    if (!q.vessel_name) {
      currentErrors[index].vessel_name = "Vessel Name is required.";
    }
    if (q.vessel_type) {
      currentErrors[index].vessel_type = "Vessel Type is required.";
    }
    if (!q.vessel_dwt) {
      currentErrors[index].vessel_dwt = "Vessel dwt is required.";
    }
    if (!q.vessel_position) {
      currentErrors[index].vessel_position = "Vessel Position is required.";
    }
    if (!q.start_date) {
      currentErrors[index].start_date = "Start date is required.";
    }
    if (!q.end_date) {
      currentErrors[index].end_date = "End date is required.";
    }
    this.setState({
      errors: currentErrors,
    });
  }

  /* istanbul ignore next */
  onContinue = () => {
   const { workExperience } = this.state

    let currentErrors = workExperience.map((q) => ({
      company: "",
      vessel_name: "",
      vessel_type: "",
      vessel_dwt: "",
      vessel_position: "",
      start_date: "",
      end_date: "",
    }));

    workExperience.forEach((q, index) => {
      if (!q.hasOwnProperty("distroy")) {
        this.validateConditions(q, index, currentErrors)
      }
    });

    const hasErrors = currentErrors.some((error) =>
      Object.values(error).some((value) => value !== "")
    );

    if (!hasErrors) {
    const profileData = this.props.route.params?.profileData
    const passPortAndVisaData = this.props.route.params?.passPortAndVisaData
    const seamanBookData = this.props.route.params?.seamanBookData
    const professionalQualificationData = this.props.route.params?.professionalQualificationData
    const licenseData = this.props.route.params?.licenseData
    const stcwCoursesData = this.props.route.params?.stcwCoursesData

    this.props.navigation.navigate("SignupEditCvScreen7", { profileData, passPortAndVisaData, seamanBookData, professionalQualificationData, licenseData, stcwCoursesData, workExperienceData: workExperience })
    }
  }
  handleDateChange = (date: Date) => {
    const { dateInputIdentifier } = this.state;
    const { index, field } = dateInputIdentifier;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    this.updateWorkExperienceField(index, field, dateString);

    this.setState({
      pickDate: false,
      dateInputIdentifier: {
        index: -1,
        field: '',
      },
    });
  }

  getCalendarLimit = () => {
    const { dateInputIdentifier } = this.state;
    const { field } = dateInputIdentifier;
    let minimumDate: any = null;
    let maximumDate: any = null;

    if (field === "start_date" || field === "end_date") {
      maximumDate = new Date();
    }

    return { minimumDate, maximumDate };
  };

  removeItemWork = (index: number) => {
    const cpyArrWork = [...this.state.workExperience]
    cpyArrWork.splice(index, 1, { ...cpyArrWork[index], distroy: true });
    this.setState({ workExperience: cpyArrWork })
    const deletedIndexes = [...this.state.deletedIndexes, index]
    this.setState({ deletedIndexes: deletedIndexes })
    this.saveExperienceStorage(cpyArrWork);
  }

  /* istanbul ignore next */
  saveExperienceStorage = async (experienceData: any) => {
    const formEditCV6 = await getStorageData("CVData")
    const formEditCV6Data = JSON.parse(formEditCV6)
    formEditCV6Data.data.data.attributes.work_experiences = experienceData
    await setStorageData("CVData", JSON.stringify(formEditCV6Data))
  }
  // Customizable Area End
}