//@ts-nocheck
import { IBlock } from "../../../../framework/src/IBlock";
import { Message } from "../../../../framework/src/Message";
import { BlockComponent } from "../../../../framework/src/BlockComponent";
import { runEngine } from "../../../../framework/src/RunEngine";
import { getStorageData, setStorageData } from "../../../../framework/src/Utilities";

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
  qualifications: Array<any>;
  displayDatePicker: boolean;
  dateInputIdentifier: any,
  deletedIndexes: any;
  errors: {
    [index: number]: {
      course: string;
      institution: string;
      qualification: string;
      grade: string;
      start_date: string;
      end_date: string;
    }

  };
  isValidated: boolean;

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
  _unsubscribeEditCV3: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      errors: [{}],
      isValidated: true,
      qualifications: [
        {
          course: '',
          institution: '',
          qualification: '',
          grade: '',
          start_date: '',
          end_date: '',
        },
      ],
      displayDatePicker: false,
      dateInputIdentifier: {
        index: -1,
        field: '',
      },
      deletedIndexes: [],
      // Customizable Area End
    };

    // Customizable Area Start
    this.subScribedMessages = [];
    // Customizable Area End

    runEngine.attachBuildingBlock(this as IBlock, this.subScribedMessages);
  }

  /* istanbul ignore next */
  async receive(from: "", message: Message) {
    // Customizable Area Start
    // Customizable Area End
  }

  async componentDidMount() {
    // Customizable Area Start
    this.getFormDataEditCV3()
    this._unsubscribeEditCV3 = this.props.navigation.addListener("focus", () => {
      this.getFormDataEditCV3();
    });
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  getFormDataEditCV3 = async () => {
    const preFillData = await getStorageData("CVData")
    if (preFillData) {
      this.fillUpForm(JSON.parse(preFillData))
    }
  }
  /* istanbul ignore next */
  fillUpForm = (preFillData) => {
    const qualifications = preFillData.data.data.attributes.professional_acedemic_qualifications
    qualifications.length !== 0 && this.setState({ qualifications })
  }
  addAnotherAcademicQualification = () => {
    const newQuanlificationsList = [...this.state.qualifications, {
      course: '',
      institution: '',
      qualification: '',
      grade: '',
      start_date: '',
      end_date: '',
    }]
    this.setState({ qualifications: newQuanlificationsList });
    this.saveQuanlificationStorage(newQuanlificationsList);
  };

  updateQualification = (index, field, value) => {
    const updatedQualifications = [...this.state.qualifications];
    updatedQualifications[index][field] = value;

    this.setState({ qualifications: updatedQualifications });
    this.saveQuanlificationStorage(updatedQualifications);
  };
  /* istanbul ignore next */
  validateConditions(q, index, currentErrors) {
    if (!q.course) {
      currentErrors[index].course = "Course is required.";
    }
    if (!q.institution) {
      currentErrors[index].institution = "Institution Name is required.";
    }
    if (!q.grade) {
      currentErrors[index].grade = "Grade is required.";
    }
    if (!q.qualification) {
      currentErrors[index].qualification = "Qualification is required.";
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
  onNextPress = () => {

    const { qualifications } = this.state;

    let currentErrors = qualifications.map((q) => ({
      course: '',
      institution: '',
      qualification: '',
      grade: '',
      start_date: '',
      end_date: '',
    }));

    qualifications.forEach((q, index) => {
      if (!q.hasOwnProperty("distroy")) {
        this.validateConditions(q, index, currentErrors)
      }
    });

    const hasErrors = currentErrors.some((error) =>
      Object.values(error).some((value) => value !== "")
    );

    if (!hasErrors) {
      const profileData = this.props?.route?.params?.profileData;
      const passPortAndVisaData = this.props?.route?.params?.passPortAndVisaData;
      const seamanBookData = this.props?.route?.params?.seamanBookData;

      this.props.navigation.navigate("SignupEditCvScreen4", {
        profileData: profileData,
        passPortAndVisaData: passPortAndVisaData,
        seamanBookData: seamanBookData,
        professionalQualificationData: qualifications,
      });
    }
  }

  handleDateChange = (date: Date) => {
    const { dateInputIdentifier, qualifications } = this.state;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    if (dateInputIdentifier.index !== -1) {
      const { index, field } = dateInputIdentifier;
      const updatedQualifications = [...qualifications];
      updatedQualifications[index][field] = dateString;

      this.setState({
        displayDatePicker: false,
        dateInputIdentifier: { index: -1, field: '' },
        qualifications: updatedQualifications,
      });
      this.saveQuanlificationStorage(updatedQualifications)
    } else {
      this.setState({ displayDatePicker: false });
    }
  };

  removeItemQualification = (index: number) => {
    const cpyArrQualification = [...this.state.qualifications]
    cpyArrQualification.splice(index, 1, { ...cpyArrQualification[index], distroy: true });
    this.setState({ qualifications: cpyArrQualification })
    this.saveQuanlificationStorage(cpyArrQualification)
    const deletedIndexes = [...this.state.deletedIndexes, index]
    this.setState({ deletedIndexes: deletedIndexes })
  }

  /* istanbul ignore next */
  saveQuanlificationStorage = async (data: any) => {
    const preFillData = await getStorageData("CVData")
    const qualificationData = JSON.parse(preFillData)
    qualificationData.data.data.attributes.professional_acedemic_qualifications = data
    await setStorageData("CVData", JSON.stringify(qualificationData))
  }
  // Customizable Area End
}