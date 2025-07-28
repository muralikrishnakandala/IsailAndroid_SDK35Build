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
  stcwCourses: Array<any>,
  toggleDatePicker: boolean,
  dateEntryIdentifier: any,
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
  _unsubscribeEditCV5: any;
  // Customizable Area End

  constructor(props: Props) {
    super(props);

    this.receive = this.receive.bind(this);

    this.state = {
      // Customizable Area Start
      timeout: 3000,
      stcwCourses: [
        {
          stcw_course: "",
          certificate_number: "",
          issue_date: "",
          expiry_date: "",
          issuing_body: "",
        }
      ],
      toggleDatePicker: false,
      dateEntryIdentifier: {
        index: -1,
        field: ""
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
    this.getFormDataEditCV5()
    this._unsubscribeEditCV5 = this.props.navigation.addListener("focus", () => {
      this.getFormDataEditCV5();
    });
    // Customizable Area End
  }

  // Customizable Area Start
  /* istanbul ignore next */
  getFormDataEditCV5 = async () => {
    const preFillCoursesData = await getStorageData("CVData")
    if (preFillCoursesData) {
      this.fillUpCoursesForm(JSON.parse(preFillCoursesData))
    }
  }

  /* istanbul ignore next */
  fillUpCoursesForm = (preFillCoursesData) => {
    const stcwCourses = preFillCoursesData.data.data.attributes.stcw_value_added_courses
    stcwCourses.length !== 0 && this.setState({ stcwCourses })
  }

  addStcwCourseView = () => {
    const newCourseList = [...this.state.stcwCourses, {
      stcw_course: "",
      certificate_number: "",
      issue_date: "",
      expiry_date: "",
      issuing_body: "",
    }]
    this.setState({stcwCourses:newCourseList});
    this.saveCourseStorage(newCourseList)
  }

  updateStcwCourseField = (index, field, value) => {
    const stcwCourses = [...this.state.stcwCourses];
    const courseToUpdate = stcwCourses[index];

    switch (field) {
      case 'stcw_course':
      case 'certificate_number':
      case 'issuing_body':
        courseToUpdate[field] = value;
        break;
      case 'issue_date':
      case 'expiry_date':
        courseToUpdate[field] = value;
        break;
      default:
        break;
    }

    this.setState({ stcwCourses });
    this.saveCourseStorage(stcwCourses)
  }

  /* istanbul ignore next */
  onNextPress = () => {
    const profileData = this.props.route.params?.profileDataObj
    const passPortAndVisaData = this.props.route.params?.passPortAndVisaDataObj
    const seamanBookData = this.props.route.params?.seamanBookDataArray
    const professionalQualificationData = this.props.route.params?.professionalQualificationDataArray
    const licenseData = this.props.route.params?.licenseData

    const { stcwCourses } = this.state

    this.props.navigation.navigate("SignupEditCvScreen6", { profileData, passPortAndVisaData, seamanBookData, professionalQualificationData, licenseData, stcwCoursesData: stcwCourses })
  }

  handleDateConfirm = (date) => {
    const { dateEntryIdentifier } = this.state;
    const { index, field } = dateEntryIdentifier;

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const dateString = `${year}-${month}-${day}`;

    this.updateStcwCourseField(index, field, dateString);

    this.setState({
      toggleDatePicker: false,
      dateEntryIdentifier: {
        index: -1,
        field: '',
      },
    });
  }

  getCalendarLimit = () => {
    const { dateEntryIdentifier } = this.state;
    const { field } = dateEntryIdentifier;
    let minimumDate: any = null;
    let maximumDate: any = null;

    if (field === "issue_date") {
      maximumDate = new Date();
    } else if (field === "expiry_date") {
      minimumDate = new Date();
    }

    return { minimumDate, maximumDate };
  };

  removeItemCourse = (index: number) => {
    const cpyArrCourse = [...this.state.stcwCourses]
    cpyArrCourse.splice(index, 1, { ...cpyArrCourse[index], distroy: true });
    this.setState({ stcwCourses: cpyArrCourse })
    const deletedIndexes = [...this.state.deletedIndexes, index]
    this.setState({ deletedIndexes: deletedIndexes })
    this.saveCourseStorage(cpyArrCourse)
  }

  /* istanbul ignore next */
  saveCourseStorage = async (courseData: any) => {
    const formEditCV5 = await getStorageData("CVData")
    const formEditCV5Data = JSON.parse(formEditCV5)
    formEditCV5Data.data.data.attributes.stcw_value_added_courses = courseData
    await setStorageData("CVData", JSON.stringify(formEditCV5Data))
  }
  // Customizable Area End
}