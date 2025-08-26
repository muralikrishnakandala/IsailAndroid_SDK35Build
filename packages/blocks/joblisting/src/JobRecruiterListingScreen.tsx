// @ts-nocheck
import React from "react";

// Customizable Area Start
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ImageBackground,
  Modal,
} from "react-native";
import Scale, { verticalScale } from "../../../components/src/Scale";
import FontAwesome from "react-native-vector-icons/FontAwesome";
import Entypo from "react-native-vector-icons/Entypo";
import AntDesign from "react-native-vector-icons/AntDesign";
import { SearchBar } from "react-native-elements";
import * as IMG_CONST from "./assets";
import {
  MenuProvider,
  Menu,
  MenuTrigger,
  MenuOptions,
  MenuOption,
} from "react-native-popup-menu";

// Customizable Area End

import JobRecruiterListingScreenController, {
  Props,
} from "./JobRecruiterListingScreenController";
import { setStorageData } from "../../../framework/src/Utilities";

export default class JobRecruiterListingScreen extends JobRecruiterListingScreenController {
  constructor(props: Props) {
    super(props);
    // Customizable Area Start
    // Customizable Area End
  }

  /* istanbul ignore next */
  renderHeaderRecJoblist = () => {
    return (
      <>
        <View style={styles.mainHeaderViewJobrecList}>
          <Text style={styles.headerText}>
            Let’s find the perfect fit for your team
          </Text>
          <TouchableOpacity
            testID="JobRecruiterListingScreen"
            activeOpacity={0.7}
            onPress={() =>
              this.props.navigation.navigate("RecruiterNotifications")
            }
            style={{
              height: Scale(45),
              width: Scale(45),
              borderWidth: 1,
              borderRadius: 50,
              justifyContent: "center",
              alignItems: "center",
              borderColor: "#000",
            }}
          >
            <FontAwesome name="bell-o" size={Scale(22)} color="#000" />
          </TouchableOpacity>
        </View>
      </>
    );
  };

  renderJobType = () => {
    console.log("this.state.jobTypeArr", this.state.jobTypeArr);
    return (
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: Scale(20),
          justifyContent: "center",
          marginTop: Scale(25),
        }}
      >
        {this.state.jobTypeArr.map((jobItem) => (
          <TouchableOpacity
            key={jobItem.id}
            onPress={() => {
              /* istanbul ignore next */
              setStorageData("jobTypeShipShore", jobItem.value)
              this.setState({
                jobTypeId: jobItem.id,
                jobType: jobItem.value,
              });
            }}
            style={{
              flexDirection: "row",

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
            <Text style={{ fontSize: 16, fontWeight: "400", color: "#000" }}>
              {jobItem.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  /* istanbul ignore next */
  featureJobComponentRecJoblist = () => {
    return (
      <View
        style={{
          height: Scale(180),
          width: "100%",
          alignSelf: "center",
          marginTop: Scale(30),
        }}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            this.props.navigation.navigate("JobPostCreation", {
              jobtype: this.state.jobType,
            });
          }}
        >
          <View
            style={{
              flexDirection: "row",
              width: "90%",
              height: Scale(72),
              alignSelf: "center",
              backgroundColor: "#2A4F56",
              borderRadius: Scale(18),
            }}
          >
            <TouchableOpacity
             onPress={() => {
              this.props.navigation.navigate("JobPostCreation", {
                jobtype: this.state.jobType,
              });
            }}
              activeOpacity={0.6}
              style={{
                marginLeft: Scale(20),
                borderRadius: Scale(12),
                backgroundColor: "#FFFFFF",
                alignSelf: "center",
                justifyContent: "center",
                height: Scale(32),
                width: Scale(32),
              }}
            >
              <AntDesign
                name="plus"
                size={Scale(22)}
                color="#000"
                style={{ alignSelf: "center" }}
              />
            </TouchableOpacity>
            <Text
              style={{
                marginLeft: Scale(20),
                fontSize: Scale(18),
                alignSelf: "center",
                fontWeight: "700",
                color: "#fff",
              }}
            >
              Post a new job
            </Text>

            <View></View>
          </View>
        </TouchableOpacity>

        <View style={{ top: Scale(22), justifyContent: "center" }}>
          <SearchBar
            testID="SearchBar"
            lightTheme
            round
            placeholder="Search candidates"
            value={this.state.search}
            containerStyle={{
              backgroundColor: "#FFFFFF",
              borderRadius: Scale(20),
              width: "90%",
              borderColor: "transparent",
              alignSelf: "center",
            }}
            inputContainerStyle={{
              alignSelf: "center",
              backgroundColor: "#FFFFFF",
              height: Scale(39),
              borderRadius: Scale(10),
            }}
            onChangeText={(text: string) => this.searchFilterFunctionRec(text)}
            clearIcon={false}
            searchIcon={{
              size: 30,
              left: Scale(305),
              top: Scale(6),
              position: "absolute",
            }}
            cancelButton={false}
          />
        </View>
      </View>
    );
  };

  /* istanbul ignore next */
  renderVerticalItemRecJobList = (item: any, index: number) => {
    return (
      <TouchableOpacity
        style={{ marginTop: Scale(5) }}
        testID="jobDetailNavigate"
        onPress={() =>
          this.props.navigation.navigate("RecruiterJobPost", { listId: item })
        }
      >
        <View
          style={{
            width: "90%",
            backgroundColor: "#FFFFFF",
            alignSelf: "center",
            borderRadius: 18,
            justifyContent: "space-around",
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              width: "95%",
              padding: Scale(3),
              marginTop: Scale(10),
              alignSelf: "center",
              alignItems: "center",
            }}
          >
            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              {item.id % 2 == 0 ? (
                <View
                  style={{
                    height: Scale(50),
                    width: Scale(50),
                    borderRadius: 50,
                    alignItems: "center",
                    backgroundColor: "#CDD5B2",
                    justifyContent: "center",
                  }}
                >
                  {0 && item?.attributes?.joblisting_icon?.url !== null ? ( // this is for a temparary untill get the job icon attribute from api currently not getting....
                    <Image
                      source={{ uri: item?.attributes?.joblisting_icon?.url }}
                      style={{
                        height: 50,
                        width: 51,
                        borderRadius: 50,
                      }}
                    />
                  ) : (
                    <Image
                      source={IMG_CONST.image_jobicon}
                      style={{
                        height: Scale(53),
                        width: Scale(57),
                        borderRadius: 50,
                        zIndex: 999,
                      }}
                    />
                  )}
                </View>
              ) : (
                <View
                  style={{
                    height: Scale(50),
                    width: Scale(50),
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#CDD5B2",
                    borderRadius: 50,
                  }}
                >
                  {0 && item?.attributes?.joblisting_icon?.url !== null ? ( //need to change later
                    <Image
                      source={{ uri: item?.attributes?.joblisting_icon?.url }}
                      style={{
                        height: 50,
                        width: 51,
                        borderRadius: 50,
                      }}
                    />
                  ) : (
                    <Image
                      source={IMG_CONST.Ship1}
                      style={{
                        height: Scale(41),
                        width: Scale(44),
                        zIndex: 999,
                        borderRadius: 50,
                      }}
                    />
                  )}
                </View>
              )}

              <View
                style={{ flex: 1, left: Scale(10), marginRight: Scale(50) }}
              >
                <Text
                  style={{
                    color: "#000",
                    fontWeight: "900",
                    fontSize: Scale(16),
                  }}
                >
                  {item?.attributes?.job_title}
                </Text>
                <Text
                  style={{ fontSize: Scale(13), color: "#000", top: Scale(3) }}
                >
                  {item?.attributes?.vessel_type} ・Start{" "}
                  {item?.attributes?.starting_condition}
                </Text>
              </View>
            </View>
            <Menu style={styles.menuStyle}>
              <MenuTrigger
                onPress={() =>
                  this.setState({
                    jobOptionModal: true,
                    selectedJobId: item?.id,
                  })
                }
              >
                <Entypo
                  name="dots-three-vertical"
                  size={Scale(24)}
                  color="#000"
                />
              </MenuTrigger>
              <MenuOptions>
                <MenuOption>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={styles.jobRow}
                    testID="modalVisibleFalse"
                    onPress={() => this.goToEditRecJobPost()}
                  >
                    <Image
                      source={IMG_CONST.editRecruiter}
                      style={styles.ShipJobListingImage}
                    />
                    <Text style={styles.recruiterJobOptionTxt}>Edit</Text>
                  </TouchableOpacity>
                </MenuOption>

                <MenuOption>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={styles.jobRow}
                    onPress={() => this.openJobRemoveModal()}
                  >
                    <Image
                      source={IMG_CONST.deleteRecruiter}
                      style={styles.ShipJobListingImage}
                    />
                    <Text style={styles.recruiterJobOptionTxt}>Remove</Text>
                  </TouchableOpacity>
                </MenuOption>
                <MenuOption>
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={styles.jobRow}
                    onPress={() => {
                      this.goToCandidateScreen();
                    }}
                  >
                    <Image
                      source={IMG_CONST.condiRecruiter}
                      style={styles.ShipJobListingImage}
                    />
                    <Text style={styles.recruiterJobOptionTxt}>Candidates</Text>
                  </TouchableOpacity>
                </MenuOption>
              </MenuOptions>
            </Menu>
          </View>

          <View
            style={{
              padding: Scale(5),
              alignItems: "center",
              width: "90%",
              alignSelf: "center",
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            <Text
              style={{ color: "#000", fontWeight: "700", fontSize: Scale(18) }}
            >
              {item?.attributes?.currency} {item?.attributes?.salary_range}
              <Text style={{ color: "#A2A5A9" }}>/mo</Text>
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  renderSeparator = () => <View style={{ height: Scale(25) }} />;

  /* istanbul ignore next */
  recentJobComponentRecJoblist = () => {
    return (
      <MenuProvider>
        <View style={{ width: "100%", alignSelf: "center", flex: 1 }}>
          <View
            style={{
              flexDirection: "row",
              width: "90%",
              alignSelf: "center",
              height: Scale(40),
              justifyContent: "space-between",
              // backgroundColor: 'grey'
            }}
          >
            <View style={{ justifyContent: "center" }}>
              <Text
                style={{
                  fontSize: Scale(20),
                  fontWeight: "700",
                  color: "#1D292F",
                }}
              >
                Your listings
              </Text>
            </View>

            <TouchableOpacity style={{ top: 1, justifyContent: "center" }}>
              <Text
                style={{
                  color: "#1D292F",
                  fontWeight: "600",
                  fontSize: Scale(12),
                }}
              ></Text>
            </TouchableOpacity>
          </View>
          <View style={{ top: Scale(5), flex: 1 }}>
            {this.state.noData !== "" && (
              <Text style={styles.noData}>{this.state.noData}</Text>
            )}
            <FlatList
              testID="btnFlatlist"
              style={{ flex: 1 }}
              contentContainerStyle={{ paddingBottom: 120 }}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
              data={this.state.VerticalDataArray}
              renderItem={({ item, index }) =>
                this.renderVerticalItemRecJobList(item, index)
              }
              ItemSeparatorComponent={() => this.renderSeparator()}
            />
          </View>
        </View>
      </MenuProvider>
    );
  };

  /*istanbul ignore next*/
  renderSelectJobOptionModal = (item: any) => {
    return (
      <Modal
        animationType="fade"
        transparent={true}
        visible={this.state.jobOptionModal}
        onRequestClose={() => {
          this.setState({ jobOptionModal: false });
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(52, 52, 52, 0.1)",
            alignItems: "flex-end",
          }}
        >
          <View
            style={{
              padding: Scale(15),
              width: Scale(130),
              backgroundColor: "#fff",
              borderRadius: Scale(15),
              marginTop: Scale(150),
              right: Scale(40),
              justifyContent: "space-around",
              flexDirection: "column",
            }}
          >
            <View style={{ width: "90%" }}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.jobRow}
                testID="modalVisibleFalse"
                onPress={() => {
                  this.goToEditRecJobPost();
                }}
              >
                <Image
                  source={IMG_CONST.editRecruiter}
                  style={styles.ShipJobListingImage}
                />
                <Text style={styles.recruiterJobOptionTxt}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.jobRow}
                onPress={() => this.openJobRemoveModal()}
              >
                <Image
                  source={IMG_CONST.deleteRecruiter}
                  style={styles.ShipJobListingImage}
                />
                <Text style={styles.recruiterJobOptionTxt}>Remove</Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.jobRow}
                onPress={() => {
                  this.goToCandidateScreen();
                }}
              >
                <Image
                  source={IMG_CONST.condiRecruiter}
                  style={styles.ShipJobListingImage}
                />
                <Text style={styles.recruiterJobOptionTxt}>Candidates</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  /* istanbul ignore next */
  confirmRemoveRecruiterJobModal = () => {
    return (
      <Modal
        testID="Modal"
        animationType="fade"
        transparent={true}
        visible={this.state.jobRemoveConfirmModal}
        onRequestClose={() => {
          this.setState({ jobRemoveConfirmModal: false });
        }}
      >
        <View style={styles.confirmModalContainer}>
          <View style={styles.confirmModalTitle}>
            <View style={{ marginLeft: Scale(17) }}>
              <Text style={styles.confirmRemoveTxt}>Remove Listing?</Text>
            </View>
            <View style={{ marginLeft: Scale(17) }}>
              <Text style={styles.sureTxt}>
                Are you sure if you want to remove your job posting?
              </Text>
            </View>
            <View style={styles.confirmBtnContainer}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={{
                  width: "45%",
                  height: Scale(40),
                  borderWidth: 1,
                  borderRadius: Scale(13),
                  justifyContent: "center",
                  borderColor: "#79888D",
                }}
                onPress={() => this.setState({ jobRemoveConfirmModal: false })}
              >
                <Text style={{ alignSelf: "center", color: "#79888D" }}>
                  Cancel
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.6}
                style={{
                  width: "45%",
                  height: Scale(40),
                  backgroundColor: "#FF6A6A",
                  borderRadius: Scale(13),
                  justifyContent: "center",
                }}
                onPress={this.onConfirmRemoveRecJob}
              >
                <Text style={{ alignSelf: "center", color: "#fff" }}>
                  Remove
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  render() {
    // Customizable Area Start
    // Merge Engine - render - Start
    return (
      <>
        <SafeAreaView style={{ flex: 1, backgroundColor: "#F7F4ED" }}>
          <ImageBackground
            source={require("../assets/Background.png")}
            resizeMode="cover"
            style={{ flex: 1 }}
          >
            {this.renderHeaderRecJoblist()}
            {this.renderJobType()}
            {this.featureJobComponentRecJoblist()}
            {this.recentJobComponentRecJoblist()}
            {this.confirmRemoveRecruiterJobModal()}
          </ImageBackground>
        </SafeAreaView>
      </>
    );
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  image_jobiconHorizontal: {
    height: Scale(50),
    width: Scale(50),
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  Ship1Horizontal: {
    height: Scale(40),
    width: Scale(42),
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  mainHeaderViewJobrecList: {
    height: Scale(90),
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: verticalScale(10),
    width: "90%",
    alignSelf: "center",
  },
  noData: {
    marginHorizontal: Scale(20),
  },
  jobRow: {
    flexDirection: "row",
  },
  menuStyle: { right: Scale(25), bottom: Scale(10) },
  ShipJobListingImage: {
    height: Scale(14),
    width: Scale(14),
    borderRadius: 50,
    marginTop: Scale(5.5),
  },
  recruiterJobOptionTxt: {
    fontSize: Scale(13),
    color: "#3E606F",
    marginLeft: Scale(3),
    fontWeight: "600",
    padding: Scale(3),
  },
  confirmModalContainer: {
    flex: 1,
    backgroundColor: "#00000060",
    justifyContent: "center",
    alignItems: "center",
  },
  confirmModalTitle: {
    flexDirection: "column",
    width: Scale(320),
    height: Scale(150),
    padding: Scale(10),
    backgroundColor: "#fff",
    borderRadius: Scale(15),
    justifyContent: "space-around",
  },
  confirmRemoveTxt: {
    fontSize: Scale(18),
    color: "#193441",
    fontWeight: "700",
  },
  sureTxt: {
    fontSize: 14,
    fontWeight: "400",
    color: "#79888D",
  },
  confirmBtnContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    width: "90%",
    alignSelf: "center",
  },

  headerText: {
    width: "82%",
    color: "#1D292F",
    fontWeight: "700",
    fontSize: Scale(29),
  },
});
// Customizable Area End
