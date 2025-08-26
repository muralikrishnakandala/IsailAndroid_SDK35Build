import { Text, StyleSheet, View, SafeAreaView, TextInput, TouchableOpacity, Image, ScrollView, ImageBackground, FlatList, KeyboardAvoidingView } from 'react-native'
// Customizable Area Start
import React from 'react'
import Feather from 'react-native-vector-icons/Feather';
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import SignupDetailScreenController from './SignupDetailScreenController'
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ActivityIndicator } from 'react-native-paper';
import { Dropdown } from 'react-native-element-dropdown';
import Modal from "react-native-modal";
export const configJSON = require("../config");
import { Picker } from '@react-native-picker/picker'
// Customizable Area End
export default class SignupDetailScreen extends SignupDetailScreenController {
  // Customizable Area Start
  renderHeader = () => {
    return (
        <View style={styles.jobSeekerCVSafeareaview}>
        <ImageBackground source={IMG_CONST.Safearea_img} style={styles.safeimage} >
          <View style={styles.safeView}>
            {this.state.signup1 !== true ?
              <TouchableOpacity testID='btnGoBack' onPress={this.btnBack} style = {{width:"20%"}}  >
                <Image source={IMG_CONST.BackButton_img} style={styles.backarrow} />
              </TouchableOpacity>
              :
              <View style={styles.backarrowViewNone} />
            }
             <View style = {{width:"60%", alignItems:"center",alignContent:"center"}}>
            <Image source={IMG_CONST.Centerlogo_img} style={styles.centerlogoimg} />
             </View>
            <View style={{ width: "20%" }}>
              <Text></Text>
            </View>
          </View>
        </ImageBackground>
      </View>
    )
  }
  renderSign = () => {
    let { shore, ship } = this.state;
    return (
      <View style={styles.singupView}>
        <Text style={styles.sinUpText}>Sign up</Text>
        <View style={styles.emailView}>
          <Text style={styles.emailText}>First name</Text>
          <View style={styles.emailInputView}>
            <TextInput style={styles.emailInput}
              testID='txtInputFirstName'
              placeholder='Your first name'
              placeholderTextColor='#5E7078'
              value={this.state.firstName}
              autoCapitalize='none'
              maxLength={20}
              keyboardType='default'
              onChangeText={(text) => this.setState({ firstName: text })}
            />
          </View>
        </View>
        <View style={styles.emailView}>
          <Text style={styles.emailText}>Last name</Text>
          <View style={styles.emailInputView}>
            <TextInput style={styles.emailInput}
              testID='txtInputLastName'
              placeholder='Your last name'
              placeholderTextColor='#5E7078'
              autoCapitalize='none'
              keyboardType='default'
              maxLength={20}
              value={this.state.lastName}
              onChangeText={(text) => this.setState({ lastName: text })}
            />
          </View>
        </View>
        <View style={styles.emailView}>
          <Text style={styles.emailText}>Email ID</Text>
          <View style={styles.emailInputView}>
            <TextInput style={styles.emailInput}
              testID='txtInputEmail'
              placeholder='Preset email id here'
              placeholderTextColor='#5E7078'
              autoCapitalize='none'
              editable={false}
              maxLength={50}
              keyboardType='email-address'
              value={this.state.email}
              onChangeText={(text) => this.setState({ email: text })}
            />
          </View>
        </View>
        <View style={styles.emailView}>
          <Text style={styles.emailText}>Phone Number</Text>
          <View style={styles.emailInputView}>
            <TextInput style={styles.emailInput}
              testID='txtInputPhone'
              placeholder='Enter Your Phone Number'
              placeholderTextColor='#5E7078'
              maxLength={16}
              keyboardType='phone-pad'
              value={this.state.phone}
              onChangeText={this.handlePhoneNumberChange}
            />
          </View>
        </View>
        <View style={{ marginHorizontal: Scale(20), marginVertical: Scale(25) }}>
          <Text style={styles.emailText}>Interested in</Text>
          <View style={{ flexDirection: 'row', marginTop: Scale(20) }}>
            <TouchableOpacity testID='testShore'
              style={this.state.shore === true ? styles.interestedInCheckBoxSelected : styles.interestedInCheckBox} onPress={() => this.setState({ shore: !shore })}>
              {shore && <Feather name="check" size={Scale(14)} color="#f7f7ef" />}
            </TouchableOpacity>
            <Text style={styles.contractText}>Shore</Text>
            <TouchableOpacity testID='testShip'
              style={[this.state.ship === true ? styles.interestedInCheckBoxSelected : styles.interestedInCheckBox, { marginLeft: Scale(15) }]} onPress={() => this.setState({ ship: !ship })}>
              {ship && <Feather name="check" size={Scale(14)} color="#f7f7ef" />}
            </TouchableOpacity>
            <Text style={styles.contractText}>Ship</Text>
          </View>
        </View>
        <View style={styles.emailView}>
          <Text style={styles.emailText}>Seaman Book</Text>
          <View style={styles.emailInputView}>
            <TextInput style={styles.emailInput}
              testID='txtInputSeamanBook'
              placeholder='Enter your seaman book'
              placeholderTextColor='#5E7078'
              autoCapitalize='none'
              maxLength={15}
              value={this.state.seamanBook}
              onChangeText={(text) => this.setState({ seamanBook: text })}
            />
          </View>
        </View>
        {this.renderContinue()}

      </View>
    )
  }
  renderResume = (item: any, index: number) => {
    return (
      <View style={{ flexDirection: 'row' }}>
        <Text style={styles.documentText}>{item.name}</Text>
        <TouchableOpacity testID='delete' style={{ alignSelf: 'center', marginLeft: Scale(10) }} onPress={() => this.deleteItem(index)}>
          <MaterialIcons name="cancel" size={Scale(17)} color="#000" />
        </TouchableOpacity>
      </View>
    )
  }
  //istanbul ignore next
  renderSignup = () => {
    return (
      <View style={styles.mainSignupView}>
        <Text style={styles.singText}>Sign up</Text>
        <Text style={styles.covidText}>Covid-19 Vaccination</Text>
        <TouchableOpacity style={styles.covidButton}
          testID='uploadCovidCerId'
          onPress={() => this.uploadCovidCer()}
        >
          <Image source={IMG_CONST.UPLODE_IMG} style={styles.uploddsImg} />
          <Text style={styles.uplodeText}>{this.state.covidCertificateFile ? this.state.covidCertificateFile : "Upload document"}</Text>
        </TouchableOpacity>
        <Text style={{ alignSelf: 'flex-start', fontWeight: '800', fontSize: Scale(11.3), color: '#193441', top: Scale(4), marginLeft: Scale(19) }}>*Note: please upload only pdf docs</Text>
        <View style={styles.openForView}>
          <Text style={styles.openText}>Open for</Text>
          <View style={styles.contractView}>
            <TouchableOpacity style={styles.connectViewOut}
              testID='jobTypeID1'
              onPress={this.openBtn} >
              <View style={[styles.connectViewIn, { backgroundColor: this.state.contract ? "black" : "#fff" }]} />
            </TouchableOpacity>
            <Text style={styles.contractText}>Contract</Text>
            <TouchableOpacity style={styles.follTimeViewOut}
              testID='jobTypeID2'
              onPress={this.contract} >
              <View style={[styles.fullTimeViewIn, { backgroundColor: this.state.fullTime ? "black" : "#fff" }]} />
            </TouchableOpacity>
            <Text style={styles.contractText}>Full-time</Text>
          </View>
          <View style={styles.onDemondView}>
            <TouchableOpacity style={styles.connectViewOut}
              testID='jobTypeID3'
              onPress={this.onDemandHandle} >
              <View style={[styles.connectViewIn, { backgroundColor: this.state.onDemond ? "black" : "#fff" }]} />
            </TouchableOpacity>
            <Text style={styles.contractText}>On-Demand</Text>
            <TouchableOpacity style={styles.follTimeViewOut}
              testID='jobTypeID4'
              onPress={this.partTimeJobHandle}  >
              <View style={[styles.fullTimeViewIn, { backgroundColor: this.state.partTime ? "black" : "#fff" }]} />
            </TouchableOpacity>
            <Text style={styles.contractText}>Part-time</Text>
          </View>
        </View>
        <Text style={styles.selfieText}>Selfie Photo Upload</Text>
        <TouchableOpacity style={styles.photoButton}
          testID='uploadPhotoID'
          onPress={() => this.uploadPhoto()}>
          <Image source={IMG_CONST.CAMERA_IMG} style={styles.photoImg} />
          <Text style={styles.uplodeText}>{this.state.profileFile ? this.state.profileFile : 'Take Photo'}</Text>
        </TouchableOpacity>
        <Text style={styles.healthText}>Health Records</Text>
        <View style={styles.healthButton}>
          <Image source={IMG_CONST.HEALTH_IMG} style={styles.healthImg} />
          {this.state.healthCertificate.length !== 0 ?
            <FlatList
              testID='btnFlatlist90'
              data={this.state.healthCertificate}
              renderItem={({ item, index }) => this.renderResume(item, index)}
              style={{ flex: 1 }}
            />
            :
            <Text style={styles.documentText}> {this.state.healthCertificate.length !== 0 ? "Upload another" : ""}</Text>
          }
        </View>
        <View>
          <TouchableOpacity style={styles.moreView}
            testID='uploadHealthCertId'
            onPress={() => this.uploadHealthCert()}>
            <Image source={IMG_CONST.ADD_IMG} style={styles.addMoreImg} />
            <Text style={styles.addtest}>Add more</Text>
          </TouchableOpacity>
          <Text style={{ alignSelf: 'flex-start', fontWeight: '800', fontSize: Scale(11.3), color: '#193441', top: Scale(4), marginLeft: Scale(19) }}>*Note: please upload only pdf docs &</Text>
          <Text style={styles.youText}>*You can upload multiple documents</Text>
        </View>

        <Text style={styles.passportText}>Passport Photo</Text>
        <TouchableOpacity style={styles.covidButton}
          testID='uplodePassportCertId'
          onPress={() => this.uplodePassportCert()}>
          <Image source={IMG_CONST.UPLODE_IMG} style={styles.uplodesImg} />
          <Text style={styles.uplodeText}>{this.state.passprotCertificateFile ? this.state.passprotCertificateFile : 'Upload Photo'}</Text>
        </TouchableOpacity>
        <Text style={styles.passportText}>Upload Video CV (30 sec)</Text>
        <TouchableOpacity style={styles.covidButton}
          testID='uploadMediaBtn'
          onPress={() => this.uploadVideo()}>
          <Image source={IMG_CONST.UPLODE_IMG} style={styles.uplodesImg} />
          <Text style={styles.uplodeText}>{this.state.videoName ? this.state.videoName : 'Upload media'}</Text>
        </TouchableOpacity>

        <Text style={{
          color: '#193441',
          fontSize: Scale(13),
          fontWeight: '600', left: Scale(20), top: Scale(2)
        }}>format accepted: Your_name_video_cv.mkv/mp4</Text>
        {this.renderContinue()}
      </View>
    )
  }

  renderItem(item:{name:string}) {
    return (
      <View style={styles.item}>
        <Text style={styles.textItem}>{item.name}</Text>
      </View>
    );
  }

  renderItemCurr(curr: any) {
    return (
      <View style={styles.item}>
        <Text style={styles.textItem}>{curr.symbol}</Text>
      </View>
    );
  }

  //istanbul ignore next
  renderCvSignup = () => {
    return (
      <View>
        <View style={styles.linkedinView}>
          <Text style={styles.singupText}>Sign up</Text>
          <Text style={styles.linkedinText}>LinkedIn URL</Text>
          <TextInput
            testID='txtInputLinkedinUrl'
            placeholder='Enter your LinkedIn profile'
            style={styles.linkedinInput}
            placeholderTextColor='#747688'
            autoCapitalize='none'
            keyboardType="default"
            value={this.state.linkedin}
            onChangeText={this.handleLinkedInURLChange}
          />
        </View>
        <View style={styles.linkedinSalaryView}>
          <Text style={styles.salaryText}>Current Salary (Monthly)</Text>
          <View style={styles.salaryCurrenySignupContainer}>
            <Dropdown
              style={styles.dropdownCurr}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              search
              maxHeight={300}
              labelField="symbol"
              valueField="code"
              placeholder="Select item"
              searchPlaceholder="Search..."
              value={this.state.currencySignUp}
              data={this.state.currenciesSignup}
              onChange={(item) => {
                this.setState({ currencySignUp: item.code });
              }}
              containerStyle={{ width: "90%" }}
              renderItem={this.renderItemCurr.bind(this)}
            />
            <TextInput
              testID='txtInputSalary'
              placeholder='Enter your Salary'
              style={styles.salaryInput}
              placeholderTextColor='#747688'
              autoCapitalize='none'
              keyboardType='numeric'
              maxLength={7}
              value={this.state.salary}
              onChangeText={(text) => this.setState({ salary: text })}
            />
          </View>
        </View>
        <View style={styles.availabilityView}>
          <Text style={styles.airportText}>Nearest International Airport (Optional)</Text>
          <Dropdown
            style={styles.dropdown}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            search
            maxHeight={300}
            labelField="name"
            valueField="value"
            placeholder="Select item"
            searchPlaceholder="Search..."
            value={this.state.airport}
            data={this.state.airportList}
            onChange={(item) => {
              this.setState({ airport: item.value });
            }}
            renderItem={this.renderItem.bind(this)}
          />
        </View>
      </View>
    )
  }

  renderDatePicker = () => {
    return (
      <DateTimePickerModal
        testID='datePicker'
        isVisible={this.state.openDatePicker}
        mode="date"
        onConfirm={(date) => this.handleDateChange(date)}
        onCancel={() => this.setState({ openDatePicker: false })}
        maximumDate={this.getCalendarLimit().maximumDate}
        minimumDate={this.getCalendarLimit().minimumDate}
      />
    )
  }

  renderResumeTraining = (item: any, index: any) => {
    const itemName = item.name.length > 18 ? `${item.name.slice(0, 21)}...` : item.name
    return (
      <View style={styles.ResumeMain}>
        <View style={styles.ResumeSecond}>
          <Text style={styles.PDF}>PDF</Text>
        </View>
        <Text style={{ alignSelf: 'center', position: 'absolute' }}>{itemName}</Text>

        <TouchableOpacity style={styles.deleteIconBox} onPress={() => this.deleteUploadedtrainingCertificate(index)}>
          <Text style={styles.deleteIconText}>X</Text>
        </TouchableOpacity>
      </View>
    )
  }

  renderAvailbility = () => {
    /* istanbul ignore next */
    return (
      <View>
        <Text style={styles.YourText}>Your availablity</Text>
        <View style={styles.avilableMainView}>
          <TouchableOpacity testID='btnAvailableId' style={styles.avilavmainView}
            onPress={this.availableBtn} >
            <View style={[styles.avilableView, { backgroundColor: this.state.avilable ? 'black' : '#fff' }]} />
          </TouchableOpacity>
          <Text style={styles.avilabletext}>Available</Text>
          <TouchableOpacity testID='btnNotAvailable' style={styles.avilavmainView}
            onPress={this.notAvailableBtn} >
            <View style={[styles.avilableView, { backgroundColor: this.state.notAvailable ? 'black' : '#fff' }]} />
          </TouchableOpacity>
          <Text style={styles.avilabletext}> Not Available</Text>
        </View>
        <View style={styles.linkedinWhenView}>
          <Text style={styles.linkedinText}>When will you be available?</Text>
          <View style={styles.dateView}>
            <TouchableOpacity testID='selectAvailabilityDate' onPress={() => this.setState({ openDatePicker: !this.state.openDatePicker, dateInputIdentifier: "availability" })}>
              <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
            </TouchableOpacity>
            <TextInput
              testID='txtInputDate'
              placeholder='Select date'
              style={styles.dateInput}
              placeholderTextColor='#747688'
              autoCapitalize='none'
              keyboardType='numeric'
              value={this.state.dateOfAvailability}
              editable={false}
              onChangeText={(text) => this.setState({ date: text })}
            />
          </View>
        </View>
        <View style={styles.linkedinWhenView}>
          <Text style={styles.linkedinText}>{"Total Work Experience (In Year)"}</Text>
          <View style={styles.dateView}>
            <TextInput
              testID='noExpinYear'
              placeholder='0'
              style={styles.noYesrExpContainer}
              placeholderTextColor='#747688'
              
              keyboardType='numeric'
              value={this.state.noExpinYear as never}
              onChangeText={(text) => this.handleNoExpInYear(text)}
            />
          </View>
        </View>
        <Text style={styles.uplodeCVText}>Upload CV</Text>
        <TouchableOpacity style={styles.uplodeButton}
          testID='uploadCVCertId'
          onPress={this.uploadCVCert}>
          <Image source={IMG_CONST.UPLODE_IMG} style={styles.uplodesImg} />
          <Text style={styles.continueText}>{this.state.cvCertificateFile ? this.state.cvCertificateFile : 'Upload your cv'}</Text>
        </TouchableOpacity>

        <Text style={{
          color: '#193441',
          fontSize: Scale(13),
          fontWeight: '600', left: Scale(20), top: Scale(2)
        }}>format accepted: your_name_cv.pdf</Text>

        <Text style={styles.uplodeCVText}>Upload STCW</Text>
        <TouchableOpacity style={styles.uplodeButton}
          testID='uploadSTCWCertButton'
          onPress={this.uploadSTCWCert}>
          <Image source={IMG_CONST.UPLODE_IMG} style={styles.uplodesImg} />
          <Text style={styles.continueText}>{this.state.STCWCertificateFile ? this.state.STCWCertificateFile : 'Upload your STCW'}</Text>
        </TouchableOpacity>

        <Text style={{
          color: '#193441',
          fontSize: Scale(13),
          fontWeight: '600', left: Scale(20), top: Scale(2)
        }}>format accepted: your_name_stcw.pdf</Text>

        <View style={styles.formMain}>
          <Text style={styles.uplodeCVText}>Upload Training and Certifications</Text>
          {this.state.trainingCertificate.length !== 0 &&
            <FlatList
              testID='btnFlatlist90'
              data={this.state.trainingCertificate}
              renderItem={({ item, index }) => this.renderResumeTraining(item, index)}
              style={{ flex: 1 }}
            />
          }

          <TouchableOpacity style={styles.uplodeButton} testID='uploadTrainingCertificatesButton'
            onPress={this.uploadTrainingCertificates}>
            <View style={styles.UploadCvView}>
              <Image source={IMG_CONST.UPLODE_IMG} style={styles.uplodesImg} />
              <Text style={styles.continueText}>{this.state.trainingCertificate.length !== 0 ? "Upload another" : "Upload your Training Certificates"}</Text>
            </View>
          </TouchableOpacity>

          <Text style={{
            color: '#193441',
            fontSize: Scale(13),
            fontWeight: '600', left: Scale(20), top: Scale(2)
          }}>format accepted: your_name_certifications.pdf</Text>

        </View>
        {this.renderContinue()}
      </View>
    )
  }
  /* istanbul ignore next */
  renderContinue = () => {
    return (
      <View>
        <ScrollView>
          {this.state.signup1 && <TouchableOpacity
            testID='btnContinueOne'
            style={styles.loginButton1Style}
            onPress={this.continue1} >
            <Text style={styles.logText}>Continue</Text>
          </TouchableOpacity>}

          {this.state.signup2 && <TouchableOpacity
            testID='btnContinueTwoTestId'
            style={styles.loginButton2Style}
            onPress={this.continue2} >
            <Text style={styles.logText}>Continue</Text>
          </TouchableOpacity>}

          {this.state.signup && <TouchableOpacity
            testID='btnContinue'
            style={styles.loginButtonStyle}
            onPress={this.signupButton} >
            {<Text style={styles.sigText}>Sign Up</Text>}
          </TouchableOpacity>}

          <View style={styles.registerTextViewStyle}>
            <Text style={styles.dontTextStyle}>{configJSON.alreadyAccount}</Text>
            <TouchableOpacity testID='btnloginlink' onPress={this.openAlert}>
              <Text style={styles.registerTextStyle}> Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    )
  }

  /* istanbul ignore next */
  renderUploadImageModal = () => {
    return (
      <Modal isVisible={this.state.showUpload} onBackdropPress={this.closeUpload} onBackButtonPress={this.closeUpload}>
        <View style={{ backgroundColor: "#fff", justifyContent: 'center', alignItems: 'center', paddingHorizontal: "5%" }}>
          <View style={{ marginTop: Scale(10), marginBottom: Scale(5), width: "100%" }}>
            <Text style={{ fontSize: Scale(16), fontWeight: "bold" }}>Select Image</Text>
          </View>
          <TouchableOpacity style={{ paddingVertical: Scale(5), width: "100%" }} testID="uploadPhotoCameraButtonTestId" onPress={this.uploadPhotoCamera}>
            <Text style={{ fontSize: Scale(13) }}>Take Photo</Text>
          </TouchableOpacity>
          <TouchableOpacity style={{ paddingVertical: Scale(5), width: "100%", marginBottom: Scale(5) }} onPress={this.uploadPhotoGalery}>
            <Text style={{ fontSize: Scale(13) }}>Choose from Library</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    )
  }

  // Customizable Area End
  render() {
    // Customizable Area Start
    return (<KeyboardAvoidingView
      style={styles.keyboardContainer}
      behavior={this.isPlatformiOS() ? 'padding' : undefined}
      keyboardVerticalOffset={this.isPlatformiOS() ? 5 : 0}
    >
      <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
        {this.renderHeader()}
        {this.state.isLoading && <Modal isVisible={this.state.isLoading} style={styles.activityIndicatoestyle}><ActivityIndicator style={{ alignSelf: "center", marginRight: Scale(30) }} size={"small"} color='#FFFCF7' /></Modal>}
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} >
          {this.state.signup1 && this.renderSign()}
          {this.state.signup1 && <View style={styles.bottmStyle} />}
        </ScrollView>
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} >
          {this.state.signup2 && this.renderSignup()}
          {this.state.signup2 && <View style={styles.bottmStyle} />}
        </ScrollView>
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false} >
          {this.state.signup && this.renderCvSignup()}
          {this.state.signup && this.renderAvailbility()}
          {this.renderDatePicker()}
          {this.renderUploadImageModal()}
          {this.state.signup && <View style={styles.bottmStyle} />}
        </ScrollView>
      </ImageBackground>
    </KeyboardAvoidingView>
    )
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  activityIndicatoestyle: {
    height: "100%",
    width: "100%",
    alignContent: "center"
  },
  ResumeMain: {
    height: Scale(56),
    width: "90%",
    alignSelf: 'center',
    marginTop: Scale(15),
    borderWidth: 2,
    borderColor: '#193441',
    borderRadius: 12, zIndex: 999,
    backgroundColor: "#FFFFFF",
    justifyContent: 'center'
  },
  ResumeSecond: {
    height: Scale(53),
    width: Scale(55), borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
    backgroundColor: '#FF6A6A',
    justifyContent: 'center',
    alignItems: 'center',
    right: 0.5
  },
  PDF: {
    color: "#FFFFFF",
    fontSize: Scale(13)
  },
  formMain: { marginTop: Scale(20), right: Scale(1.5) },
  UploadCvTouchable: {
    height: Scale(56),
    width: "100%", alignSelf: "center",
    marginTop: Scale(10), borderWidth: 2,
    borderColor: '#193441',
    borderRadius: 12, zIndex: 999,
    backgroundColor: "#FFFFFF",
    justifyContent: 'center',
    alignItems: 'center',
  },
  UploadCvView: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    left: Scale(4),
    width: "100%",
    right: 8
  },
  bottmStyle: { height: Scale(40) },
  keyboardContainer: {
    flex: 1
  },
  container: {
    flex: 1
  },
  scroll: {},
  safeareaview: {
    // height: Scale(122)
    marginBottom: Scale(-16)
  },
  safeimage: {
       height: Scale(170),
       width: "100%",
       borderBottomLeftRadius: Scale(24),
       borderBottomRightRadius: Scale(24),
       justifyContent: "center",
       paddingTop: Scale(40),
       paddingBottom: Scale(24),
  },
   jobSeekerCVSafeareaview: { marginBottom: Scale(-25) },
  safeView: {
     flexDirection: "row",
        height: "100%",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: Scale(-30),
        marginHorizontal: Scale(20),
        paddingHorizontal: Scale(14),
        borderBottomLeftRadius: Scale(24),
        borderBottomRightRadius: Scale(24),
  },
  backarrow: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#FCFFF5",
    resizeMode: 'contain'
  },
  centerlogoimg: {
    height: Scale(32),
    width: Scale(70)
  },
  singupView: {
    marginTop: Scale(32)
  },
  singupText: {
    fontSize: Scale(36),
    fontWeight: '700',
    lineHeight: Scale(48),
    color: '#193441',
    fontFamily: "serif"
  },
  singText: {
    fontSize: Scale(36),
    fontWeight: '700',
    lineHeight: Scale(48),
    color: '#193441',
    marginLeft: Scale(15),
    fontFamily: "serif"
  },
  sinUpText: {
    fontSize: Scale(36),
    fontWeight: '700',
    lineHeight: Scale(48),
    color: '#193441',
    marginLeft: Scale(18),
    fontFamily: "serif"
  },
  emailView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: 'center',
    marginTop: Scale(25),
    borderColor: '#193441'
  },
  passwordlView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: 'center',
    marginTop: Scale(30),
  },
  confirmpasswordlView: {
    height: Scale(70),
    borderBottomWidth: 0.3,
    width: Scale(380),
    alignSelf: 'center',
    marginTop: Scale(30),
  },
  emailText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(21.80),
    color: '#193441',
    paddingLeft: Scale(3)
  },
  emailInputView: {
    width: Scale(300),
  },
  passInputView: {
    width: Scale(300),
  },
  emailInput: {
    paddingTop: Scale(8),
    fontSize: Scale(12),
    fontWeight: '400',
    marginTop: Scale(10),
    color: '#193441'
  },
  loginButtonStyle: {
    height: Scale(48),
    width: Scale(380),
    alignSelf: 'center',
    borderRadius: Scale(12),
    backgroundColor: '#3E606F',
    marginTop: Scale(54),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButton1Style: {
    height: Scale(48),
    width: Scale(380),
    alignSelf: 'center',
    borderRadius: Scale(12),
    backgroundColor: '#3E606F',
    marginTop: Scale(48),
    alignItems: 'center',
    justifyContent: 'center'
  },
  loginButton2Style: {
    height: Scale(48),
    width: Scale(380),
    alignSelf: 'center',
    borderRadius: Scale(12),
    backgroundColor: '#3E606F',
    marginTop: Scale(48),
    alignItems: 'center',
    justifyContent: 'center'
  },

  logText: {
    fontSize: Scale(18),
    fontWeight: '400',
    color: '#FCFFF5',
    lineHeight: Scale(24.51),
  },
  sigText: {
    fontSize: Scale(18),
    fontWeight: '400',
    color: '#FCFFF5',
    lineHeight: Scale(24.51),
    fontFamily: "serif"
  },
  registerTextViewStyle: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: Scale(8)
  },
  dontTextStyle: {
    fontSize: Scale(12),
    fontWeight: '400',
    lineHeight: Scale(16.34),
    color: '#193441'
  },
  registerTextStyle: {
    fontSize: Scale(12),
    fontWeight: '700',
    color: "#193441",
    lineHeight: Scale(16.34),
    fontFamily: "serif"
  },
  mainSignupView: {
    marginTop: Scale(10)
  },
  covidText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginLeft: Scale(15),
    marginTop: Scale(30),
    color: '#193441'
  },
  passportText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginLeft: Scale(15),
    marginTop: Scale(20),
    color: '#193441'
  },
  selfieText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginLeft: Scale(15),
    marginTop: Scale(22),
    color: '#193441'
  },
  healthText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginLeft: Scale(15),
    marginTop: Scale(20),
    color: '#193441'
  },
  covidButton: {
    borderWidth: 1,
    height: Scale(50),
    width: Scale(385),
    borderRadius: Scale(12),
    marginTop: Scale(12),
    flexDirection: 'row',
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: '#4E4E4E',
    paddingRight: Scale(15)
  },
  healthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: Scale(15),
    marginTop: Scale(12),
    paddingRight: Scale(15)
  },
  photoButton: {
    borderWidth: 1,
    height: Scale(50),
    width: Scale(385),
    borderRadius: Scale(12),
    marginTop: Scale(12),
    flexDirection: 'row',
    backgroundColor: '#E8E8E8',
    alignItems: 'center',
    alignSelf: 'center',
    borderColor: '#4E4E4E'
  },
  openForView: {
    marginTop: Scale(20),
    marginLeft: Scale(15)
  },
  openText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    color: '#193441'
  },
  contractView: {
    flexDirection: 'row',
    marginTop: Scale(18)
  },
  onDemondView: {
    marginTop: Scale(16),
    flexDirection: 'row'
  },
  connectViewOut: {
    height: Scale(20),
    width: Scale(20),
    borderWidth: 1,
    borderRadius: Scale(20),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#193441'
  },
  follTimeViewOut: {
    height: Scale(20),
    width: Scale(20),
    borderWidth: 1,
    borderRadius: Scale(20),
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Scale(20),
    borderColor: '#193441'
  },
  connectViewIn: {
    height: Scale(12),
    width: Scale(12),
    borderRadius: Scale(20),
    backgroundColor: '#fff'
  },
  fullTimeViewIn: {
    height: Scale(12),
    width: Scale(12),
    borderRadius: Scale(20),
    backgroundColor: '#fff'
  },
  contractText: {
    fontSize: Scale(12),
    fontWeight: '400',
    lineHeight: Scale(16.34),
    marginLeft: Scale(15),
    color: '#193441'
  },
  safeareaImg: {
    height: Scale(30),
    width: Scale(30),
    marginLeft: Scale(15)
  },
  uplodesImg: {
    height: Scale(20),
    width: Scale(25),
    marginLeft: Scale(15),
    resizeMode: 'contain'
  },
  photoImg: {
    height: Scale(30),
    width: Scale(30),
    marginLeft: Scale(15),
    resizeMode: 'contain'
  },
  uploddsImg: {
    height: Scale(20),
    width: Scale(25),
    marginLeft: Scale(15),
    resizeMode: 'contain'
  },
  addMoreImg: {
    height: Scale(20),
    width: Scale(20),
    tintColor: "#fff",
    resizeMode: 'contain'
  },
  healthImg: {
    height: Scale(15),
    width: Scale(15),
    marginLeft: Scale(5),
    resizeMode: 'contain'
  },
  uplodeText: {
    fontSize: Scale(12),
    marginLeft: Scale(15),
    fontWeight: '400',
    lineHeight: Scale(16.34),
    color: '#193441',
    width: "80%"
  },
  documentText: {
    fontSize: Scale(12),
    marginLeft: Scale(15),
    fontWeight: '600',
    lineHeight: Scale(22),
    color: '#193441B2'
  },
  moreView: {
    height: Scale(30),
    width: Scale(100),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Scale(12),
    marginLeft: Scale(15),
    borderRadius: Scale(12),
    backgroundColor: '#3E606F',
    flexDirection: 'row'
  },
  addtest: {
    fontSize: Scale(12),
    fontWeight: '600',
    lineHeight: Scale(17),
    marginLeft: Scale(5),
    color: "#fff"
  },
  uplodeButton: {
    borderWidth: 1,
    height: Scale(48),
    borderRadius: Scale(12),
    backgroundColor: '#fff',
    width: Scale(380),
    alignSelf: 'center',
    marginTop: Scale(12),
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: Scale(15),
    paddingRight: Scale(15)
  },
  uplodeImg: {
    height: Scale(22),
    width: Scale(22)
  },
  uplodeCVText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(17),
    marginLeft: Scale(15),
    marginTop: Scale(20),
    color: '#193441'
  },
  continueText: {
    fontSize: Scale(12),
    fontWeight: '400',
    paddingLeft: Scale(12),
    lineHeight: Scale(17),
  },
  deleteIconBox: {
    height: "100%",
    position: "absolute",
    alignSelf: "flex-end",
    width: Scale(50),
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
  },
  deleteIconText: {
    color: "#000",
    fontSize: 20
  },
  youText: {
    alignSelf: 'flex-start',
    fontWeight: '800',
    fontSize: Scale(11.3),
    color: '#193441',
    top: Scale(4),
    marginLeft: Scale(19)
  },
  linkedinView: {
    height: Scale(145),
    width: Scale(380),
    alignSelf: 'center',
    borderBottomWidth: 0.3,
    borderColor: '#193441',
  },
  linkedinWhenView: {
    height: Scale(95),
    width: Scale(380),
    alignSelf: 'center',
    borderBottomWidth: 0.3,
    borderColor: '#193441'
  },
  linkedinSalaryView: {
    height: Scale(67),
    width: Scale(380),
    alignSelf: 'center',
    borderBottomWidth: 0.8,
    marginTop: Scale(20),
    borderColor: '#193441'
  },
  linkedinText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginTop: Scale(32),
    color: '#193441'
  },
  salaryText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    color: '#193441',
  },
  airportText: {
    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginTop: Scale(18),
    color: '#193441',
  },
  dateView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateImg: {
    height: Scale(20),
    width: Scale(20),
    resizeMode: 'contain'
  },
  dateInput: {
    marginLeft: Scale(10),
    color: "#193441",
    height: Scale(40)
  },
  linkedinInput: {
    fontSize: Scale(12),
    fontWeight: '400',
    color: '#193441',
    minHeight: Scale(48)
  },
  NearestInput: {
    fontSize: Scale(12),
    fontWeight: '400',
    color: '#193441',
  },
  salaryInput: {
    fontSize: Scale(12),
    fontWeight: '400',
    color: '#193441',
    minHeight: Scale(48)
  },
  availabilityView: {
    height: Scale(85),
    width: Scale(380),
    alignSelf: 'center',
    // borderBottomWidth: 0.3,
    // color: '#193441'
  },
  YourText: {

    fontSize: Scale(16),
    fontWeight: '600',
    lineHeight: Scale(22),
    marginLeft: Scale(15),
    marginTop: Scale(20),
    color: '#193441'
  },
  avilableMainView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Scale(18)
  },
  avilavmainView: {
    borderWidth: 0.5,
    height: Scale(20),
    width: Scale(20),
    borderRadius: Scale(16),
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Scale(20),
  },

  avilableView: {
    height: Scale(11),
    width: Scale(11),
    borderRadius: Scale(10),
    backgroundColor: '#fff'
  },
  avilabletext: {
    fontSize: Scale(12),
    paddingLeft: Scale(10),
    fontWeight: '400',
    lineHeight: Scale(16.34),
    color: '#193441'

  },
  interestedInCheckBox: {
    height: Scale(20),
    width: Scale(20),
    borderWidth: 1,
    borderRadius: Scale(3),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#324A52',
  },
  interestedInCheckBoxSelected: {
    height: Scale(20),
    width: Scale(20),
    borderWidth: 1,
    borderRadius: Scale(3),
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#324A52',
    backgroundColor: '#16333B'
  },
  txtInput: {
    marginHorizontal: Scale(3),
    borderBottomColor: '#193441',
    borderBottomWidth: Scale(1),
    paddingVertical: Scale(6),
  },
  dropdown: {
    marginTop: Scale(5),
    height: Scale(40),
    width: Scale(380),
    alignSelf: 'center',
    borderBottomColor: '#193441',
    borderBottomWidth: Scale(1),
  },
  icon: {
    marginRight: 5,
  },
  item: {
    padding: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textItem: {
    flex: 1,
    fontSize: Scale(15.5),
  },
  placeholderStyle: {
    fontSize: Scale(14.5),
  },
  selectedTextStyle: {
    fontSize: Scale(14),
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    height: 40,
    fontSize: Scale(15),
  },
  backarrowViewNone: {
    height: Scale(24),
    width: Scale(24),
  },
  salaryCurrenySignupContainer: {
    flexDirection: 'row',
    // borderBottomColor: '#193441',
    // borderBottomWidth: Scale(1), width: '90%',
    // alignSelf: 'center'
  },
  pickerSignUp: {
    width: Scale(135),
  },
  dropdownCurr: {
    height: Scale(48),
    width: Scale(135),
  },
  noYesrExpContainer: {
    marginLeft: Scale(1),
    width: Scale(100),
    color: "#193441",
    height: Scale(40)
  }
})
// Customizable Area End