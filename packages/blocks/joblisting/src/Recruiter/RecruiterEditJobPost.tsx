//@ts-nocheck
import React from 'react'
// Customizable Area Start
import {
    Text, StyleSheet, View, SafeAreaView, TouchableOpacity, ImageBackground,
    Image, ScrollView, TextInput, Modal, Alert, Dimensions,ActivityIndicator
} from 'react-native'
import RecruiterEditJobPostController from './RecruiterEditJobPostController'
import Scale from '../../../../components/src/Scale'
import * as IMG_CONST from '../assets';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { Dropdown } from 'react-native-element-dropdown';
import { Picker } from '@react-native-picker/picker';
import QuillEditor, { QuillToolbar } from 'react-native-cn-quill';
import { responsiveHeight, responsiveWidth } from 'react-native-responsive-dimensions';
export const configJSON = require("../config");

const SCREEN_WIDTH = Dimensions.get("window").width;
// Customizable Area End
export default class RecruiterEditJobPost extends RecruiterEditJobPostController {
    // Customizable Area Start
    renderItemofCurrency = (item: { label:string, value: number }) => {
        return (
            <View style={styles.itemJobPost}>
                <Text style={styles.textItemJobPost}>{item.label}</Text>
            </View>
        )
    };

    renderItemofjobCategories = (item: { name:string}) => {
        return (
            <View style={styles.itemJobPost}>
                <Text style={styles.textItemJobPost}>{item.name}</Text>
            </View>
        )
    };
    renderHeadEditCv7 = () => {
        return (
            <SafeAreaView>
                <ImageBackground source={IMG_CONST.Safearea_img} style={styles.headerImgSyle} >
                    <View style={styles.editCvHeaderView}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.BackButton_img} style={styles.editCvBackArrow} />
                        </TouchableOpacity>
                        <View style={{ marginRight: Scale(30) }}>
                            <Text style={{ color: "#FCFFF5", fontSize: Scale(24), fontWeight: '700', }}>Edit Job Post</Text>
                        </View>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </ImageBackground>
            </SafeAreaView>
        )
    }

    /* istanbul ignore next */
    rendersEditJobPostDatePicker = () => {
        return (
            <DateTimePickerModal
                testID='editJobPostDatePicker'
                isVisible={this.state.pickDate}
                mode="date"
                onConfirm={(date) => this.handlesEditJobPostDateChange(date)}
                onCancel={() => this.setState({ pickDate: false })}
                minimumDate={new Date()}
            />
        )
    }

    renderItemShipTypeEdit(item: any) {
        return (
            <View style={styles.itemEditJobPost}>
                <Text style={styles.textItemEditJobPost}>{item.value}</Text>
            </View>
        );
    }

    /* istanbul ignore next */
    renderEditCvForm7 = () => {

        // const req=this.props.route?.params.jobdesc.attributes.responsibilities
        // const jobdesc=this.props.route?.params.jobdesc.attributes.job_description
          return (
              <View>
                  <Text style={styles.labelTxtStyle}>Open Position*</Text>
                  <Dropdown
                      testID='openPosition'
                      style={styles.dropdownEditJobPost}
                      placeholderStyle={styles.placeholderStyleEditJobPost}
                      selectedTextStyle={styles.selectedTextStyleEditJobPost}
                      inputSearchStyle={styles.inputSearchStyleEditJobPost}
                      iconStyle={styles.iconStyleEditJobPost}
                      containerStyle={{ padding: Scale(15), width: '90%' }}
                      itemContainerStyle={{ padding: Scale(6) }}
                      search
                      maxHeight={300}
                      labelField="label"
                      valueField="value"
                      searchPlaceholder="Search..."
                      value={this.state.openPosition}
                      placeholder='Enter position option'
                      data={this.state.openPositionEditList}
                      onChange={(item) => {
                          this.setState({ openPosition: item.value })
                      }}
                      renderItem={this.renderItemShipTypeEdit.bind(this)}
                  />
                  {this.state.openPosition === "Other" &&
                      <TextInput
                          testID='openPositionOtherEditTestID'
                          value={this.state.openPosOtherEdit}
                          placeholder='Enter other open position here'
                          placeholderTextColor='#7B898D'
                          onChangeText={(text) => this.setState({ openPosOtherEdit: text })}
                          style={styles.txtInput6}
                      />
                  }
                  {this.state.openTypePosition === "ship" &&<><Text style={styles.labelTxtStyle}>Type of Ship*</Text>
                  <Dropdown
                      testID='typeOfShip'
                      style={styles.dropdownEditJobPost}
                      placeholderStyle={styles.placeholderStyleEditJobPost}
                      selectedTextStyle={styles.selectedTextStyleEditJobPost}
                      inputSearchStyle={styles.inputSearchStyleEditJobPost}
                      iconStyle={styles.iconStyleEditJobPost}
                      containerStyle={{ padding: Scale(15), width: '90%' }}
                      itemContainerStyle={{ padding: Scale(6) }}
                      search
                      maxHeight={300}
                      labelField="label"
                      valueField="value"
                      searchPlaceholder="Search..."
                      value={this.state.typeOfShip}
                      placeholder='Enter type of ship'
                      data={this.state.shipTypeEditList}
                      onChange={(item) => {
                          this.setState({ typeOfShip: item.value })
                      }}
                      renderItem={this.renderItemShipTypeEdit.bind(this)}
                  />
                  </>
                  }
                  {this.state.openTypePosition === "ship" && this.state.typeOfShip === "Other" &&
                      <TextInput
                          testID='typeOfShipOtherEditTestID'
                          value={this.state.shipTypeOtherEdit}
                          placeholder='Enter other type of ship here'
                          placeholderTextColor='#7B898D'
                          onChangeText={(text) => this.setState({ shipTypeOtherEdit: text })}
                          style={styles.txtInput6}
                      />
                  }
                  <Text style={styles.labelTxtStyle}>Location*</Text>
                  <TextInput
                      testID='location'
                      value={this.state.location}
                      placeholder='Enter job location'
                      placeholderTextColor='#7B898D'
                      onChangeText={(text) => this.setState({ location: text })}
                      style={styles.txtInput6}
                  />
                  <Text style={styles.labelTxtStyle}>Job Description*</Text>
                  {
                      this.state.isEditorReady?
                  <View>
                      <QuillEditor
                          containerId={"2"}
                          style={styles.editor1}
                          ref={this._editorNew1}
                          autoSize
                          container={true}
                          quill={{
                              modules: {
                                  toolbar: false,
                              },
                              placeholder: "Enter job Description here"
                          }}
                          initialHtml={this.state.jobDesc}
                          onHtmlChange={(content) => {
                              const jobDesc = content.html
                            this.setState({ jobDesc: jobDesc });
                          }}
                      />
                      <View style={{ width: '90%', alignSelf: 'center' }}>
                          <QuillToolbar editor={this._editorNew1}
                              options="full"
                              theme="light" />
                      </View>
                  </View>:<ActivityIndicator size="large" color="#2d2d2d" />
                  }
                  <Text style={styles.labelTxtStyle}>Requirements*</Text>
                  {this.state.isEditorReady?
                  <View>
                       <QuillEditor
                          containerId={"1"}
                          style={styles.editor2}
                          ref={this._editorNew}
                          autoSize
                          container={true}
                          quill={{
                              modules: {
                                  toolbar: false,
                              },
                              placeholder: "Enter job Requirements here"
                          }}
                          initialHtml={this.state.jobRequeremets}
                          onHtmlChange={(content) => {
                              const jobRequeremets = content.html
                              this.setState({ jobRequeremets: jobRequeremets });
                          }}
                      />
                      <View style={{ width: '90%', alignSelf: 'center' }}>
                          <QuillToolbar editor={this._editorNew}
                              options="full"
                              theme="light" />
                      </View>
                  </View>:<ActivityIndicator size="large" color="#2d2d2d" />}
                  <View style={styles.dateInputView}>
                      <Text style={{
                          fontWeight: '700',
                          marginTop: Scale(30),
                          fontSize: Scale(14),
                          lineHeight: Scale(19.07),
                          color: '#193441'
                      }}>Start Date*</Text>
                      <View style={styles.dateView6}>
                          <TouchableOpacity
                              testID='selectTo'
                              onPress={() => this.setState({ pickDate: true })}
                          >
                              <Image source={IMG_CONST.CALENDER_IMG} style={styles.dateImg} />
                          </TouchableOpacity>
                          <TextInput
                              testID={"startDate"}
                              value={this.state.startDate}
                              style={styles.selectDate1}
                              placeholder='dd/mm/yyyy'
                              placeholderTextColor='#7B898D'
                              autoCapitalize='none'
                              onChangeText={(text) => this.setState({ startDate: text })}
                              editable={false}
                          />
                      </View>
                  </View>
    
                  <Text style={styles.labelTxtStyle}>Salary(Monthly)*</Text>
                  <View style={styles.salaryCurrenyContainer}>
                      <Dropdown
                          data-test-id="currancyTestIDEdit"
                          style={styles.pickerJobPost}
                          placeholderStyle={styles.placeholderStyle}
                          selectedTextStyle={styles.selectedTextStyleJobPost}
                          inputSearchStyle={styles.inputSearchStyleJobPost}
                          iconStyle={styles.iconStyleJobPost}
                          containerStyle={{ padding: Scale(15), width: "50%" }}
                          itemContainerStyle={{ padding: Scale(6) }}
                          maxHeight={300}
                          placeholder={configJSON.currencyPlaceHolder}
                          value={this.state.currency}
                          data={this.state.currencies}
                          onChange={this.handleCurrancy}
                          renderItem={this.renderItemofCurrency} labelField={"label"}
                          valueField={"label"} />
                      <TextInput
                          testID='salary'
                          value={this.state.salary}
                          placeholder='Enter salary range'
                          placeholderTextColor='#7B898D'
                          onChangeText={(text) => {
                              let newEditJobText = '';
                              let numbersEditJob = '0123456789';
                              for (const textIndex of text) {
                                  if (numbersEditJob.indexOf(textIndex) > -1) {
                                      newEditJobText = newEditJobText + textIndex;
                                  }
                                  else {
                                      Alert.alert("Please enter numbers only");
                                  }
                              }
                              this.setState({ salary: newEditJobText });
                          }}
                          style={{ marginHorizontal: Scale(20), paddingVertical: Scale(6) }}
                      />
                  </View>
                  <Text style={styles.labelTxtStyle}>Duration</Text>
                  <TextInput
                      testID='jobDuretion'
                      value={this.state.jobDuretion}
                      placeholder='Enter duration of job'
                      placeholderTextColor='#7B898D'
                      onChangeText={(text) => this.setState({ jobDuretion: text })}
                      style={styles.txtInput6}
                  />
                  {/* <Text style={styles.labelTxtStyle}>Category*</Text>
    
                  <Dropdown
                          data-test-id="category_ids"
                          style={{width:responsiveWidth(50)}}
                          placeholderStyle={styles.placeholderCategoryStyle}
                          selectedTextStyle={[styles.selectedTextStyleJobPost,{marginHorizontal:responsiveHeight(2)}]}
                          inputSearchStyle={styles.inputSearchStyleJobPost}
                          iconStyle={styles.iconStyleJobPost}
                          containerStyle={{ padding: Scale(0), width: "40%",marginHorizontal:responsiveHeight(2) }}
                          itemContainerStyle={{ padding: Scale(0) }}
                          maxHeight={300}
                          placeholder={configJSON.categoryText}
                          value={this.state.categoryTitle}
                          data={this.state.jobCategories}
                          onChange={this.handlejobCategories}
                          renderItem={this.renderItemofjobCategories}
                          labelField={"name"}
                          valueField={"name"} 
                          
                          /> */}
    
                  <Text style={styles.labelTxtStyle}>Job Type*</Text>
                  <View style={styles.radioView}>
                      {this.state.jobTypeArray.map((jobItem) =>
                          <TouchableOpacity
                              key={jobItem.id}
                              testID={"jobTypeRadio" + jobItem.id}
                              onPress={() => this.toggleRadioButton(jobItem)}
                              style={styles.radioElementView}
                          >
                              <View
                                  style={styles.selectedRadioElementView}>
                                  {this.state.jobType === jobItem.value && <View style={styles.selectedJobType} />}
                              </View>
                              <Text style={styles.radioTitle}>{jobItem.label}</Text>
                          </TouchableOpacity>
                      )}
                  </View>
    
                  <Text style={styles.labelTxtStyle}>Upload Job Icon</Text>
                  <TouchableOpacity style={styles.editPostIconButton}
                      testID='uplodeJob_Icon'
                      onPress={() => this.uplodeJobsIconsFile()}>
                      <Image source={IMG_CONST.UPLODE_IMG} style={styles.uploadsImgEditPost} />
                      <Text style={styles.uploadEditText}>{this.state.jobsEditIconsFile ? this.state.jobsEditIconsFile : 'Upload Icon'}</Text>
                  </TouchableOpacity>
              </View>
          )
      }
    /* istanbul ignore next */
    popUpModelEditJobRec = () => {
        return (
            <Modal
                testID='popUpModelEditJobRecTest'
                animationType="fade"
                visible={this.state.modalVisible}
                transparent={true}
                onRequestClose={() => {
                    /* istanbul ignore next */
                    this.setState({ modalVisible: false });
                }}
            >
                <View style={{ flex: 1, alignItems: "center", backgroundColor: "#00000060", justifyContent: "center" }}>
                    <View style={{ width: Scale(320), height: Scale(150), backgroundColor: "#fff", alignItems: "center", borderRadius: Scale(15), justifyContent: "space-around" }}>
                        <View>
                            <Image source={IMG_CONST.postAddSuccess} style={{ width: 50, height: 50, alignSelf: 'center', marginBottom: Scale(15) }} />
                            <Text style={{ fontSize: 14, fontWeight: '600' }}>Password changed successfully</Text>
                        </View>
                    </View>
                </View>
            </Modal>
        )
    }

    renderContinueEditJob = () => {
        return (
            <TouchableOpacity style={styles.applyNowViewdes} testID={"btnApplyJobData"}
                onPress={() => this.updatePost()}
            >
                <Text style={styles.saveTxtDes}>Update & Save</Text>
            </TouchableOpacity>
        )
    }
    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.Backgroung_img} style={styles.container}>
                {this.renderHeadEditCv7()}
                <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
                    {this.renderEditCvForm7()}
                    {this.renderContinueEditJob()}
                    {this.rendersEditJobPostDatePicker()}
                </ScrollView>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    editPostIconButton: {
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
    uploadsImgEditPost: {
        height: Scale(20),
        width: Scale(25),
        marginLeft: Scale(15),
        resizeMode: 'contain'
    },
    uploadEditText: {
        fontSize: Scale(12),
        marginLeft: Scale(15),
        fontWeight: '400',
        lineHeight: Scale(16.34),
        color: '#193441',
        width: "80%"
    },
    headerImgSyle: {
        height: Scale(122),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center'
    },
    editCvHeaderView: {
        flexDirection: 'row',
        width: "90%",
        marginLeft: Scale(25),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Scale(-20),
    },
    labelTxtStyleJobPost: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    editCvBackArrow: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#FCFFF5',
        resizeMode: 'contain'
    },
    editCVHeaderCenterLogo: {
        height: Scale(32),
        width: Scale(70)
    },
    labelTxtStyle: {
        fontSize: Scale(14),
        fontWeight: '700',
        marginLeft: Scale(20),
        marginTop: Scale(30),
        lineHeight: Scale(19.07),
        color: '#193441'
    },
    radioTitle: { fontSize: 12, fontWeight: "400", color: "#000" },
    selectedRadioElementView: { width: 17, height: 17, borderRadius: 10, borderColor: "#000", borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginRight: 6 },
    radioElementView: { flexDirection: "row", alignItems: 'flex-end', marginRight: Scale(13), marginTop: Scale(16) },
    radioView: { flexDirection: "row", alignItems: 'center', marginLeft: Scale(20), width: "50%", flexWrap: 'wrap' },
    txtInput6: { marginHorizontal: Scale(20), borderBottomColor: '#193441', borderBottomWidth: Scale(1), paddingVertical: Scale(6) },
    editcvTitle: { fontSize: Scale(36), fontWeight: '700', color: '#193441', marginHorizontal: Scale(20) },
    jobTypeOptionView: {
        flexDirection: 'row',
        marginTop: Scale(18),
        marginHorizontal: Scale(20)
    },
    onDemondView: {
        marginTop: Scale(16),
        flexDirection: 'row'
    },
    jobTypeRadiobtnOuter: {
        height: Scale(20),
        width: Scale(20),
        borderWidth: 1,
        borderRadius: Scale(20),
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#193441'
    },
    jobTypeOptionTxt: {
        fontSize: Scale(12),
        fontWeight: '400',
        lineHeight: Scale(17),
        marginLeft: Scale(15),
        color: '#193441'
    },
    dropdownText: {
        fontSize: 16,
    },
    selectedJobType: { width: 9, height: 9, backgroundColor: "#000", borderRadius: 5 },
    placeholderText: {
        color: '#7B898D',
        fontSize: Scale(14),
        fontWeight: '400',
    },
    dateView6: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: Scale(12)
    },
    dateImg: {
        height: Scale(20),
        width: Scale(20),
        marginRight: Scale(6)
    },
    selectDate1: {
        padding: Scale(-8),color:'#193441'
    },
    dateInputView: {
        height: Scale(95),
        width: '90%',
        alignSelf: 'center',
        borderBottomWidth: 1,
        borderColor: '#193441',
    },
    applyNowViewdes: {
        padding: Scale(16), width: '90%',
        backgroundColor: '#3E606F', alignSelf: 'center',
        borderRadius: Scale(15), alignItems: 'center',
        justifyContent: 'center',
        marginTop: Scale(50), marginBottom: Scale(30)
    },
    saveTxtDes: {
        color: '#FFFFFF',
        fontSize: Scale(18),
        alignSelf: 'center'
    },
    shareView6: {
        height: Scale(56),
        width: Scale(56), borderRadius: Scale(40),
        backgroundColor: '#FCFFF5', justifyContent: 'center',
        alignItems: 'center', marginRight: Scale(3)
    },
    salaryCurrenyContainer: {
        flexDirection: 'row',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1), width: '90%',
        alignSelf: 'center'
    },
    picker: {
        width: Scale(135),
    },
    dropdownEditJobPost: {
        marginTop: Scale(5),
        height: Scale(40),
        width: "90%",
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
    },
    placeholderStyleEditJobPost: {
        fontSize: Scale(14.5),
    },
    selectedTextStyleEditJobPost: {
        fontSize: Scale(14),
    },
    iconStyleEditJobPost: {
        width: 20,
        height: 20,
    },
    inputSearchStyleEditJobPost: {
        height: 40,
        fontSize: Scale(15),
    },
    itemEditJobPost: {
        padding: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemEditJobPost: {
        flex: 1,
        fontSize: Scale(15.5),
    },
    root: {
        flex: 1,
        backgroundColor: '#00000000',
    },
    editor1: {
        flex: 1,
        height: 200,
        width: SCREEN_WIDTH * 0.91,
        marginHorizontal: Scale(20),
        marginVertical: Scale(5),
        backgroundColor: '#00000000',
    },
    editor2: {
        flex: 1,
        height: 200,
        width: SCREEN_WIDTH * 0.91,
        marginHorizontal: Scale(20),
        marginVertical: Scale(5),
        backgroundColor: '#00000000',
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
        marginHorizontal:responsiveHeight(5)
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
    pickerJobPost: {
        width: Scale(130),
    },
    dropdownJobPost: {
        marginHorizontal: Scale(22),
        marginTop: Scale(5),
        height: Scale(40),
        width: "90%",
        alignSelf: 'center',
        borderBottomColor: '#193441',
        borderBottomWidth: Scale(1),
    },

    placeholderStyle: {
        fontSize: Scale(14.5),
        width: "30%"
    },
    placeholderCategoryStyle: {
        fontSize: Scale(14.5),
        width: "100%",
        marginHorizontal:responsiveHeight(2)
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    textItemJobPost: {
        flex: 1,
        fontSize: Scale(15.5),
    },
})
// Customizable Area Start