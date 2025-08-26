import React from "react";
// Customizable Area Start
import {
  Text,
  StyleSheet,
  View,
  SafeAreaView,
  TouchableOpacity,
  ImageBackground,
  Image,
  ScrollView,
  TextInput,
  Modal,
  ActivityIndicator,
  Alert,
  Platform,
  Dimensions,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import JobPostCreationController, {
  configJSON,
} from "./JobPostCreationController";
import Scale from "../../../../components/src/Scale";
import * as IMG_CONST from "../assets";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Dropdown } from "react-native-element-dropdown";
import QuillEditor, { QuillToolbar } from "react-native-cn-quill";

const SCREEN_WIDTH = Dimensions.get("window").width;
// Customizable Area End

export default class JobPostCreation extends JobPostCreationController {
  // Customizable Area Start
  /* istanbul ignore next */
  renderHeadEditRecJobCreation = () => {
    console.log("jobtype", this.state.jobtype);

    return (
      <View>
        <ImageBackground
          source={IMG_CONST.Safearea_img}
          style={styles.headerImgSyle5}
        >
          <View style={styles.editCvHeaderView}>
            <TouchableOpacity
              testID="btnGoBack"
              onPress={() => this.props.navigation.goBack()}
            >
              <Image
                source={IMG_CONST.BackButton_img}
                style={styles.editCvBackArrow5}
              />
            </TouchableOpacity>
            <Image
              source={IMG_CONST.Centerlogo_img}
              style={styles.editCVHeaderCenterLogo5}
            />
            <View></View>
          </View>
        </ImageBackground>
      </View>
    );
  };

  /* istanbul ignore next */
  rendersJobPostDatePicker = () => {
    return (
      <DateTimePickerModal
        testID="jobPostDatePicker"
        isVisible={this.state.pickDate}
        mode="date"
        onConfirm={(date) => this.handlesJobPostDateChange(date)}
        onCancel={() => this.setState({ pickDate: false })}
        minimumDate={new Date(new Date().getTime() + 24 * 60 * 60 * 1000)}
      />
    );
  };
  /* istanbul ignore next */
  renderItemShip(item: { label: string; value: string }) {
    return (
      <View style={styles.itemJobPost}>
        <Text style={styles.textItemJobPost}>{item.value}</Text>
      </View>
    );
  }

  renderItemofCategory = (item: { label: string; value: string }) => {
    return (
      <View style={styles.itemJobPost}>
        <Text style={styles.textItemJobPost}>{item.label}</Text>
      </View>
    );
  };

  renderItemofCurrency = (item: { label: string; value: number }) => {
    return (
      <View style={styles.itemJobPost}>
        <Text style={styles.textItemJobPost}>{item.label}</Text>
      </View>
    );
  };

  /* istanbul ignore next */
  renderEditCvFormRecJobCreation = () => {
    return (
      <View>
        <Text style={styles.editcvTitle5}>Add Job Post</Text>
        <Text style={styles.labelTxtStyleJobPost}>Job Type*</Text>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginLeft: Scale(20),
            width: "50%",
            flexWrap: "wrap",
          }}
        >
          {this.state.jobTypeArr.map((jobItem) => (
            <TouchableOpacity
              key={jobItem.id}
              testID={jobItem.id + "jobTypeRadio"}
              onPress={() => {
                /* istanbul ignore next */
                this.setState({
                  jobTypeId: jobItem.id,
                  jobType: jobItem.value,
                });
              }}
              style={{
                flexDirection: "row",
                alignItems: "flex-end",
                marginRight: Scale(13),
                marginTop: Scale(16),
              }}
            >
              <View
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: 10,
                  borderColor: "#000",
                  borderWidth: 1,
                  alignItems: "center",
                  justifyContent: "center",
                  marginRight: 6,
                }}
              >
                {this.state.jobTypeId === jobItem.id && (
                  <View
                    style={{
                      width: 9,
                      height: 9,
                      backgroundColor: "#000",
                      borderRadius: 5,
                    }}
                  />
                )}
              </View>
              <Text style={{ fontSize: 12, fontWeight: "400", color: "#000" }}>
                {jobItem.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <Text style={styles.labelTxtStyleJobPost}>Open Position*</Text>
        <Dropdown
          testID="openPosition"
          style={styles.dropdownJobPost}
          placeholderStyle={styles.placeholderStyleJobPost}
          selectedTextStyle={styles.selectedTextStyleJobPost}
          inputSearchStyle={styles.inputSearchStyleJobPost}
          iconStyle={styles.iconStyleJobPost}
          containerStyle={{ padding: Scale(15), width: "90%" }}
          itemContainerStyle={{ padding: Scale(6) }}
          search
          maxHeight={300}
          labelField="label"
          valueField="value"
          searchPlaceholder="Search..."
          value={this.state.openPosition}
          placeholder="Select open position"
          data={this.state.openPosList}
          onChange={(item) => {
            this.setState({ openPosition: item.value });
          }}
          renderItem={this.renderItemShip}
        />
        {this.state.openPosition === "Other" && (
          <TextInput
            testID="openPositionOtherTestID"
            value={this.state.openPosOther}
            placeholder="Enter other open position here"
            placeholderTextColor="#7B898D"
            onChangeText={(text) => this.setState({ openPosOther: text })}
            style={styles.txtInput}
          />
        )}

        {this.state.jobtype !== "shore" && (
          <View>
            <Text style={styles.labelTxtStyleJobPost}>Duration</Text>
            <TextInput
              testID="hairColor"
              value={this.state.jobDuration}
              placeholder="Enter duration of job"
              placeholderTextColor="#7B898D"
              onChangeText={(text) => this.handleJobDuration(text)}
              style={styles.txtInput}
            />
          </View>
        )}
        {/* Category required for Offship (ship) */}
        {/* <Text style={styles.labelTxtStyleJobPost}>Category*</Text>
            <Dropdown
              testID="categoryTestId"
              style={styles.dropdownJobPost}
              placeholderStyle={styles.placeholderStyleJobPost}
              selectedTextStyle={styles.selectedTextStyleJobPost}
              inputSearchStyle={styles.inputSearchStyleJobPost}
              iconStyle={styles.iconStyleJobPost}
              containerStyle={{ padding: Scale(15), width: "90%" }}
              itemContainerStyle={{ padding: Scale(6) }}
              maxHeight={300}
              value={this.state.category}
              placeholder={configJSON.categoryPlaceHolder}
              data={this.state.jobCategories}
              onChange={this.handleCategory}
              renderItem={this.renderItemofCategory}
              labelField={"label"}
              valueField={"value"}
            /> */}

        {this.state.jobtype !== "shore" && (
          <View>
            <Text style={styles.labelTxtStyleJobPost}>Type of Ship*</Text>
            <Dropdown
              testID="typeOfShip"
              style={styles.dropdownJobPost}
              placeholderStyle={styles.placeholderStyleJobPost}
              selectedTextStyle={styles.selectedTextStyleJobPost}
              inputSearchStyle={styles.inputSearchStyleJobPost}
              iconStyle={styles.iconStyleJobPost}
              containerStyle={{ padding: Scale(15), width: "90%" }}
              itemContainerStyle={{ padding: Scale(6) }}
              search
              maxHeight={300}
              labelField="label"
              valueField="value"
              searchPlaceholder="Search..."
              value={this.state.typeOfShip}
              placeholder="Select ship type"
              data={this.state.shipTypeList}
              onChange={(item) => {
                this.setState({ typeOfShip: item.value });
              }}
              renderItem={this.renderItemShip}
            />
            {this.state.typeOfShip === "Other" && (
              <TextInput
                testID="typeOfShipOtherTestID"
                value={this.state.shipTypeOther}
                placeholder="Enter other type of ship here"
                placeholderTextColor="#7B898D"
                onChangeText={(text) => this.setState({ shipTypeOther: text })}
                style={styles.txtInput}
              />
            )}
          </View>
        )}

        <Text style={styles.labelTxtStyleJobPost}>Location*</Text>
        <TextInput
          testID="bloodGroup"
          value={this.state.location}
          placeholder="Enter job location"
          placeholderTextColor="#7B898D"
          onChangeText={(text) => this.setState({ location: text })}
          style={styles.txtInput}
        />
        <Text style={styles.labelTxtStyleJobPost}>Salary(Monthly)*</Text>
        <View style={styles.salaryCurrenyContainerJobPost}>
          <Dropdown
            data-test-id="currancyTestID"
            style={styles.pickerJobPost}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyleJobPost}
            inputSearchStyle={styles.inputSearchStyleJobPost}
            iconStyle={styles.iconStyleJobPost}
            containerStyle={{ padding: Scale(15), width: "50%" }}
            itemContainerStyle={{ padding: Scale(6) }}
            maxHeight={300}
            search
            searchPlaceholder="Search"
            placeholder={configJSON.currencyPlaceHolder}
            value={this.state.currencyJobPost}
            data={this.state.currenciesJobPost}
            onChange={this.handleCurrancy}
            renderItem={this.renderItemofCurrency}
            labelField={"label"}
            valueField={"value"}
          />
          <TextInput
            testID="eyeColor"
            value={this.state.salary}
            keyboardType="numeric"
            placeholder="Enter salary range"
            placeholderTextColor="#7B898D"
            onChangeText={(text) => {
              let newText = "";
              let numbers = "0123456789";
              for (const textIndexJobPost of text) {
                if (numbers.indexOf(textIndexJobPost) > -1) {
                  newText = newText + textIndexJobPost;
                } else {
                  Alert.alert("Please enter numbers only");
                }
              }
              this.setState({ salary: newText });
            }}
            style={{ marginHorizontal: Scale(20), paddingVertical: Scale(6) }}
          />
        </View>

        <View style={styles.dateInputView5}>
          <Text
            style={{
              fontSize: Scale(14),
              fontWeight: "700",
              marginTop: Scale(30),
              lineHeight: Scale(19.07),
              color: "#193441",
            }}
          >
            Start Date*
          </Text>
          <View style={styles.dateView}>
            <TouchableOpacity
              testID="selectTo"
              onPress={() => this.setState({ pickDate: true })}
            >
              <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
            </TouchableOpacity>
            <TextInput
              testID={"startDate"}
              style={styles.selectDate1}
              placeholder="dd/mm/yyyy"
              placeholderTextColor="#7B898D"
              autoCapitalize="none"
              value={this.state.startDate}
              onChangeText={(text) => this.setState({ startDate: text })}
              editable={false}
            />
          </View>
        </View>

        <Text style={styles.labelTxtStyleJobPost}>Job Description*</Text>
        <View style={{ maxHeight: 100, overflow: "hidden", marginVertical: Scale(5),}}>
        <QuillEditor
          style={[styles.editor, { maxHeight: 100 }]}
          ref={this._editor}
          quill={{
            modules: {
              toolbar: false,
            },
            placeholder: configJSON.jobDescription,
          }}
          autoSize
          container={true}
          onHtmlChange={(content) => {
            const jobDesc = content.html;
            this.setState({ jobDesc: jobDesc });
          }}
          webview={{
            scrollEnabled: true,
            nestedScrollEnabled: true,
          }}
        />
          </View>
        <View style={styles.editorStyle}>
          <QuillToolbar editor={this._editor} options="full" theme="light" />
        </View>

        <Text style={styles.labelTxtStyleJobPost}>Requirements*</Text>
        <View style={{ maxHeight: 100, overflow: "hidden", marginVertical: Scale(5),}}>
        <QuillEditor
          style={[styles.editor, { maxHeight: 100 }]}
          ref={this._editor1}
          quill={{
            modules: {
              toolbar: false,
            },
            placeholder: configJSON.requirementText,
          }}
          autoSize
          container={true}
          onHtmlChange={(content) => {
            const jobRequeremets = content.html;
            this.setState({ jobRequeremets: jobRequeremets });
          }}
          webview={{
            scrollEnabled: true,
            nestedScrollEnabled: true,
          }}
        />
        </View>
        <View style={styles.editorStyle}>
          <QuillToolbar editor={this._editor1} options="full" theme="light" />
        </View>

        <Text style={styles.labelTxtStyleJobPost}>Upload Job Icon</Text>
        <TouchableOpacity
          style={styles.postIconButton}
          testID="uplodeJob_Icon"
          onPress={() => this.uploadJobsIconsFile()}
        >
          <Image source={IMG_CONST.UPLODE_IMG} style={styles.uploadsImgPost} />
          <Text style={styles.uploadText}>
            {this.state.jobsIconsFile
              ? this.state.jobsIconsFile
              : "Upload Icon"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  };
  /* istanbul ignore next */
  popUpModelRecJobCreation = () => {
    return (
      <Modal
        transparent={true}
        animationType="fade"
        visible={this.state.modalVisible}
        onRequestClose={() => {
          this.setState({ modalVisible: false });
        }}
      >
        <View
          style={{
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: "#00000060",
          }}
        >
          <View
            style={{
              width: Scale(320),
              justifyContent: "space-around",
              height: Scale(150),
              borderRadius: Scale(15),
              alignItems: "center",
              backgroundColor: "#fff",
            }}
          >
            <View>
              <Image
                source={IMG_CONST.postAddSuccess}
                style={{
                  width: 50,
                  height: 50,
                  alignSelf: "center",
                  marginBottom: Scale(15),
                }}
              />
              <Text style={{ fontSize: 14, fontWeight: "600" }}>
                Job posted successfully!
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    );
  };
  /* istanbul ignore next */
  renderContinueRecJobCreation = () => {
    return (
      <TouchableOpacity
        activeOpacity={0.9}
        testID={"btnApplyJobData"}
        style={styles.applyNowView1}
        onPress={() => this.onPostJob()}
      >
        {this.state.isLoadingText ? (
          <ActivityIndicator
            size={"small"}
            color="#fff"
            style={{ right: Scale(5), zIndex: 999, marginLeft: Scale(170) }}
          />
        ) : (
          <Text style={styles.applyNowTxt1}>Post Job</Text>
        )}
        <TouchableOpacity
          testID={"btnApplyJobData1"}
          style={styles.shareView1}
          activeOpacity={0.9}
          onPress={() => this.onPostJob()}
        >
          <Image
            source={IMG_CONST.image_vector}
            style={{ height: Scale(24), width: Scale(24) }}
          />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };
  // Customizable Area End
  render() {
    // Customizable Area Start
    return (
      <ImageBackground
        source={IMG_CONST.Backgroung_img}
        style={styles.container5}
      >
        {this.renderHeadEditRecJobCreation()}
        <ScrollView showsVerticalScrollIndicator={false} style = {{marginBottom:Scale(20), flex:1}}>
          {this.renderEditCvFormRecJobCreation()}
          {this.popUpModelRecJobCreation()}
          {this.renderContinueRecJobCreation()}
          {this.rendersJobPostDatePicker()}
        </ScrollView>
      </ImageBackground>
    );
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  container5: {
    flex: 1,
    backgroundColor: "#FFFCF7",
  },
  postIconButton: {
    borderWidth: 1,
    height: Scale(50),
    width: Scale(385),
    borderRadius: Scale(12),
    marginTop: Scale(12),
    flexDirection: "row",
    backgroundColor: "#E8E8E8",
    alignItems: "center",
    alignSelf: "center",
    borderColor: "#4E4E4E",
    paddingRight: Scale(15),
  },
  uploadsImgPost: {
    height: Scale(20),
    width: Scale(25),
    marginLeft: Scale(15),
    resizeMode: "contain",
  },
  uploadText: {
    fontSize: Scale(12),
    marginLeft: Scale(15),
    fontWeight: "400",
    lineHeight: Scale(16.34),
    color: "#193441",
    width: "80%",
  },
  headerImgSyle5: {
    height: Scale(160),
    width: "100%",
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    justifyContent: "center",
    marginBottom: Scale(-30),
    paddingTop: Scale(60),paddingBottom: Scale(40),
  },
  editCvHeaderView: {
    flexDirection: "row",
    marginLeft: Scale(15),
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Scale(25),
  },
  editCvBackArrow5: {
    height: Scale(24),
    width: Scale(24),
    tintColor: "#FCFFF5",
    marginLeft: 5,
    resizeMode: "contain",
  },
  txtInput: {
    marginHorizontal: Scale(20),
    borderBottomColor: "#193441",
    borderBottomWidth: Scale(1),
    paddingVertical: Scale(6),
  },
  editcvTitle5: {
    fontSize: Scale(36),
    fontWeight: "700",
    color: "#193441",
    marginHorizontal: Scale(20),
    paddingTop: Scale(25),
  },
  jobTypeOptionView: {
    flexDirection: "row",
    marginTop: Scale(18),
    marginHorizontal: Scale(20),
  },
  editCVHeaderCenterLogo5: {
    height: Scale(32),
    width: Scale(70),
    right: Scale(30),
  },
  labelTxtStyleJobPost: {
    fontSize: Scale(14),
    fontWeight: "700",
    marginLeft: Scale(20),
    marginTop: Scale(30),
    lineHeight: Scale(19.07),
    color: "#193441",
  },
  onDemondView: {
    marginTop: Scale(16),
    flexDirection: "row",
  },
  follTimeViewOut: {
    height: Scale(20),
    width: Scale(20),
    borderWidth: 1,
    borderRadius: Scale(20),
    alignItems: "center",
    justifyContent: "center",
    marginLeft: Scale(20),
    borderColor: "#193441",
  },
  jobTypeRadiobtnInner: {
    height: Scale(12),
    width: Scale(12),
    borderRadius: Scale(20),
    backgroundColor: "#fff",
  },
  fullTimeViewIn: {
    height: Scale(12),
    width: Scale(12),
    borderRadius: Scale(20),
    backgroundColor: "#fff",
  },
  jobTypeRadiobtnOuter: {
    height: Scale(20),
    width: Scale(20),
    borderWidth: 1,
    borderRadius: Scale(20),
    alignItems: "center",
    justifyContent: "center",
    borderColor: "#193441",
  },
  jobTypeOptionTxt: {
    fontSize: Scale(12),
    fontWeight: "400",
    lineHeight: Scale(17),
    marginLeft: Scale(15),
    color: "#193441",
  },
  placeholderText: {
    color: "#7B898D",
    fontSize: Scale(14),
    fontWeight: "400",
  },
  dateView: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Scale(12),
  },
  dateImg: {
    height: Scale(20),
    width: Scale(20),
    marginRight: Scale(6),
  },
  selectDate1: {
    padding: Scale(-8),
    color: "#193441",
  },
  dropdown: {
    borderBottomWidth: Scale(1),
    paddingVertical: Scale(8),
    borderBottomColor: "#193441",
    marginHorizontal: Scale(20),
  },
  dropdownText: {
    fontSize: 16,
  },
  dateInputView5: {
    height: Scale(95),
    width: "90%",
    alignSelf: "center",
    borderBottomWidth: 1,
    borderColor: "#193441",
  },
  shareView1: {
    height: Scale(56),
    width: Scale(56),
    borderRadius: Scale(40),
    backgroundColor: "#FCFFF5",
    justifyContent: "center",
    alignItems: "center",
    marginRight: Scale(3),
  },
  applyNowView1: {
    height: Scale(64),
    width: "90%",
    marginHorizontal: Scale(20),
    backgroundColor: "#3E606F",
    borderRadius: Scale(40),
    alignItems: "center",
    flexDirection: "row",
    marginTop: Scale(50),
    justifyContent: "space-between",
  },
  applyNowTxt1: {
    color: "#FCFFF5",
    fontSize: Scale(18),
    marginLeft: Scale(140),
  },
  salaryCurrenyContainerJobPost: {
    flexDirection: "row",
    borderBottomColor: "#193441",
    borderBottomWidth: Scale(1),
    width: "90%",
    alignSelf: "center",
  },
  pickerJobPost: {
    width: Scale(135),
  },
  dropdownJobPost: {
    marginTop: Scale(5),
    height: Scale(40),
    width: "90%",
    alignSelf: "center",
    borderBottomColor: "#193441",
    borderBottomWidth: Scale(1),
  },
  placeholderStyleJobPost: {
    fontSize: Scale(14.5),
  },

  placeholderStyle: {
    fontSize: Scale(14.5),
    width: "30%",
  },

  selectedTextStyleJobPost: {
    fontSize: Scale(14),
  },
  iconStyleJobPost: {
    width: 20,
    height: 20,
  },
  inputSearchStyleJobPost: {
    height: 40,
    fontSize: Scale(15),
  },
  itemJobPost: {
    padding: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textItemJobPost: {
    flex: 1,
    fontSize: Scale(15.5),
  },
  title: {
    fontWeight: "bold",
    alignSelf: "center",
    paddingVertical: 10,
  },
  root: {
    flex: 1,
    backgroundColor: "#00000000",
  },
  editor: {
    backgroundColor: "#00000000",
    height: 200,
    padding: 0,
    // marginHorizontal: Scale(20),
    // marginVertical: Scale(5),
    width: SCREEN_WIDTH * 0.91,
    alignSelf: "center",
  },
  editorStyle: {
    width: "90%",
    alignSelf: "center",
    marginLeft: 20,
    marginRight: 20,
    overflow: "hidden",
  },
});
// Customizable Area Start
