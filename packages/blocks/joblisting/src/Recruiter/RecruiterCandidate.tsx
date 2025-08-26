// Customizable Area Start
import {
  Text,
  StyleSheet,
  View,
  SafeAreaView,
  Image,
  TouchableOpacity,
  FlatList,
  ImageBackground,
  ScrollView,
  Modal, 
  Linking,
  ActivityIndicator,
} from "react-native";
import React from "react";
import Scale from "./../../../../components/src/Scale";
import * as IMG_CONST from "./../assets";
import RecruiterCandidateController from "./RecruiterCandidateController";

// Customizable Area End
export default class RecruiterCandidate extends RecruiterCandidateController {
  // Customizable Area Start
  renderHead = () => {
    return (
      <View style={styles.safeareaview}>
        <ImageBackground source={IMG_CONST.image_head} style={styles.safeimage}>
          <View style={styles.safeView}>
            <TouchableOpacity
              testID="btnGoBack"
              onPress={() => this.props.navigation.goBack()}
            >
              <Image
                source={IMG_CONST.Backbutton_img}
                style={styles.backarrow}
              />
            </TouchableOpacity>
            <Text style={styles.hearderTitle}>Candidate CV</Text>
            <TouchableOpacity
              style={{ bottom: Scale(10), right: Scale(5), marginTop: 10 }}
              testID="btnDownload"
              onPress={() => {
                this.downloadCandidateCv()
              }}
            >
              <Image
                source={IMG_CONST.download}
                style={{
                  height: Scale(24),
                  width: Scale(24),
                  resizeMode: "cover",
                  marginTop: Scale(6),
                }}
              />
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </View>
    );
  };

  popUpModel = () => {
    return (
      <Modal
        testID="Modal"
        animationType="fade"
        transparent={true}
        visible={this.state.modalVisiblePopUp}
        onRequestClose={this.onModalClosePressed}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#00000060",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              flexDirection: "column",
              width: Scale(320),
              height: Scale(150),
              padding: Scale(10),
              backgroundColor: "#fff",
              borderRadius: Scale(15),
              justifyContent: "space-around",
            }}
          >
            <View style={{ marginLeft: Scale(17) }}>
              <Text
                style={{
                  fontSize: Scale(18),
                  color: "#193441",
                  fontWeight: "700",
                }}
              >
                {this.state.modalTitle}
              </Text>
            </View>
            <View style={{ marginLeft: Scale(17) }}>
              <Text
                style={{ fontSize: 14, fontWeight: "400", color: "#79888D" }}
              >
                {this.state.modalDescription}
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-around",
                width: "90%",
                alignSelf: "center",
              }}
            >
              {(this.state.modalType === "Approve" ||
                this.state.modalType === "Reject") && (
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
                    onPress={this.onModalClosePressed}
                  >
                    <Text style={{ alignSelf: "center", color: "#79888D" }}>
                      Cancel
                    </Text>
                  </TouchableOpacity>
                )}
              {(this.state.modalType === "Approve" ||
                this.state.modalType === "Reject") && (
                  <TouchableOpacity
                    testID="btnConnectRejectConfirm"
                    activeOpacity={0.6}
                    style={{
                      width: "45%",
                      height: Scale(40),
                      backgroundColor:
                        this.state.modalType === "Approve"
                          ? "#3E606F"
                          : "#FF6A6A",
                      borderRadius: Scale(13),
                      justifyContent: "center",
                    }}
                    onPress={this.onApproveRejectPress}
                  >
                    <Text style={{ alignSelf: "center", color: "#fff" }}>
                      {this.state.modalConfirmText}
                    </Text>
                  </TouchableOpacity>
                )}
              {(this.state.modalType === "ConfirmApprove" ||
                this.state.modalType === "ConfirmReject") && (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={{
                      width: "100%",
                      height: Scale(40),
                      backgroundColor: "#3E606F",
                      borderRadius: Scale(13),
                      justifyContent: "center",
                    }}
                    onPress={this.onModalResultConfirmPressed}
                    testID="btnModalResultConfirm"
                  >
                    <Text style={{ alignSelf: "center", color: "#fff" }}>
                      {this.state.modalConfirmText}
                    </Text>
                  </TouchableOpacity>
                )}
            </View>
          </View>
        </View>
      </Modal>
    );
  };
  /* istanbul ignore next */
  renderItem = (item: any, index: number) => {
    return (
      <View style={styles.workExperience} key={index}>
        <View style={styles.experienceTitleAndDate}>
          <Text style={styles.experienceTitle}>
            {item.vesselPosition}
          </Text>
          <Text style={styles.experienceDate}>
            {item.dateRange}
          </Text>
        </View>
        <Text style={styles.experienceShipType}>
          {item.vesselName}
        </Text>
        <Text style={styles.experienceDescription}>
          {item.company}
        </Text>
      </View>
    )
  }

  /* istanbul ignore next */
  videoCvPart = () => {
    return (
      <View style={{ width: "88%", alignSelf: 'center' }}>
        <View>
          <Text style={styles.sectionTitle}>Video CV</Text>
          <View style={{ height: Scale(56), width: "100%", alignSelf: 'center', borderColor: '#3E606F', borderWidth: 2, marginTop: Scale(15), borderRadius: Scale(12) }}>
            <Image source={IMG_CONST.LogoMain} style={{ height: Scale(56), width: Scale(48), bottom: Scale(2), right: Scale(2) }} />
            <Image source={IMG_CONST.IconVideo} style={{ height: Scale(17.6), width: Scale(24), bottom: Scale(17), right: Scale(2), position: 'absolute', left: Scale(11) }} />
            <View style={{ position: 'absolute', marginLeft: Scale(65), top: Scale(10) }}> 
              <Text style={{ fontSize: Scale(13.5), fontWeight: "bold" }}>{this.state.videoName ? this.state.videoName.substring(0,this.state.videoName.lastIndexOf('.')).slice(0,28) + this.state.videoName.substring(this.state.videoName.lastIndexOf('.'), this.state.videoName.length) : "Video CV not uploaded"}</Text>
              {this.state.videoName !== "" && <Text style={{ fontSize: Scale(10), fontWeight: "400" }}>Last used on 7/4/2023</Text>}
            </View>
          </View>
        </View>
        {this.state.videoName !== "" &&
          <TouchableOpacity
            style={{ bottom: Scale(17), right: Scale(25), position: 'absolute' }}
            testID="btnDownloadVideo"
            onPress={() => {
              this.downloadVideoCv()
            }}
          >
            <Image
              source={IMG_CONST.downloadBlue}
              style={{
                height: Scale(24),
                width: Scale(24),
                resizeMode: "cover",
                marginTop: Scale(6),
              }}
            />
          </TouchableOpacity>}
      </View>
    )
  }

  renderCVDownloadSuccessMessage = () => {
    return (
      <Modal
        testID="modelid"
        transparent={true}
        animationType="fade"
        visible={this.state.modalVisible}
        onRequestClose={() => {
          this.setState({ modalVisible: false });
        }}
      >
        <View style={styles.popUpView}>
          <View style={styles.popUpSubView}>
            <View>
              <Image source={IMG_CONST.postAddSuccess} style={styles.rightImg} />
              <Text style={styles.messageTxt}>File successfully saved on your device</Text>
            </View>
          </View>
        </View>
      </Modal>
    )
  }

  renderFooter = () => {
    return !this.state.statusUpdated ? (
      <View style={[styles.footerContainer, styles.sectionContainer]}>
        <TouchableOpacity
          style={styles.rejectButton}
          onPress={this.onRejectButtonPressed}
          testID="btnReject"
        >
          <Text style={styles.rejectText}>Reject</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.acceptButton}
          onPress={this.onConnectButtonPressed}
          testID="btnConnect"
        >
          <Text style={styles.acceptText}>Connect</Text>
        </TouchableOpacity>
      </View>
    ) : (
      <View style={[styles.footerContainer, styles.sectionContainer]}>
        <View
          style={{
            backgroundColor: "#91AA9D80",
            borderRadius: Scale(40),
            minHeight: Scale(64),
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <View
            style={{
              backgroundColor: "#FCFFF5",
              position: "absolute",
              top: Scale(4),
              left: Scale(4),
              bottom: Scale(4),
              borderRadius: 50,
              width: Scale(56),
              height: Scale(56),
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={IMG_CONST.tick}
              style={{
                height: Scale(24),
                width: Scale(24),
                resizeMode: "cover",
              }}
            />
          </View>
          <Text
            style={{
              color: "#FCFFF5",
              fontSize: Scale(18),
              fontWeight: "400",
            }}
          >
            {this.state.statusResultText}
          </Text>
        </View>
      </View>
    );
  };

  renderLoading = () => (
    <>
      {this.state.loading ? (
        <View style={styles.loadingIcon}>
          <ActivityIndicator color={"white"} size={"large"} />
        </View>
      ) : undefined}
    </>
  );

  renderSTCWCertificates = () => {
    return (
      <>
        {this.state.STCWCertificates.length > 0 &&
        <View style={styles.stcwMainView}>
            <Text style={styles.sectionTitle}>STCW</Text>
            {
              this.state.STCWCertificates?.map((pdfFileData) => {
                /*istanbul ignore next*/
                return (
                  <View>
                    <View style={styles.fileViewBox}>
                      <View style={styles.PDFView}>
                        <Text style={styles.PDF}>PDF</Text>
                      </View>
                      <View style={styles.fileNameView}>
                        <Text style={styles.fileNameText}>{pdfFileData?.data?.file_name ? pdfFileData.data.file_name.substring(0, pdfFileData.data.file_name.lastIndexOf('.')).slice(0, 28) + pdfFileData.data.file_name.substring(pdfFileData.data.file_name.lastIndexOf('.'), pdfFileData.data.file_name.length) : "STCW Certificate"}</Text>
                      </View>
                    </View>
                    <TouchableOpacity
                      style={styles.stcwDownloadButton}
                      testID="downloadSTCWCertificateButton"
                      onPress={() => {
                        this.downloadSTCWCertificate(pdfFileData?.data?.stcw_certificate, pdfFileData?.data?.file_name)
                      }}
                    >
                      <Image
                        source={IMG_CONST.downloadBlue}
                        style={styles.downloadButtonIcon}
                      />
                    </TouchableOpacity>
                  </View>
                )
              })
            }
          </View>
        }
      </>
    )
  }

  renderTrainingCertificate = () => {
    const { trainingCertificate } = this.state;
  
    if (trainingCertificate.length === 0) {
      return null;
    }
    /*istanbul ignore next*/
    return (
      <View style={styles.stcwMainView}>
        <Text style={styles.sectionTitle}>Training Certificate</Text>
        {trainingCertificate?.map((certificate, index) => (
          <View key={index}>
            {certificate?.data?.map((file:any, fileIndex:number) => (
              <View key={fileIndex}>
                <View style={styles.fileViewBox}>
                  <View style={styles.PDFView}>
                    <Text style={styles.PDF}>PDF</Text>
                  </View>
                  <View style={styles.fileNameView}>
                    <Text style={styles.fileNameText}>
                      {file?.file_name ? this.truncateFileName(file.file_name) : "Training Certificate"}
                    </Text>
                  </View>
                </View>
                <TouchableOpacity
                  testID={`downloadTrainingCertificateButton-${index}-${fileIndex}`}
                  style={styles.stcwDownloadButton}
                  onPress={() => this.downloadTrainingCertificate(file.training_and_certifications, file.file_name)}
                >
                  <Image
                    source={IMG_CONST.downloadBlue}
                    style={styles.downloadButtonIcon}
                  />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        ))}
      </View>
    );
  };
   /*istanbul ignore next*/
  truncateFileName = (fileName:any) => {
    const MAX_LENGTH = 28;
    const extensionIndex = fileName.lastIndexOf('.');
    const truncatedFileName = fileName.substring(0, extensionIndex).slice(0, MAX_LENGTH) + fileName.substring(extensionIndex, fileName.length);
    return truncatedFileName;
  };
  

  // Customizable Area End
  render() {
    // Customizable Area Start  
    /* istanbul ignore next */
    return (
      <ImageBackground
        source={IMG_CONST.background_img}
        style={styles.container}
        testID="imgBackground"
      >
        {this.renderHead()}
        {this.renderLoading()}
        <ScrollView showsVerticalScrollIndicator={false}>
          {this.state.candidateCVData?.fullName && (
            <View style={{ paddingHorizontal: Scale(24) }} testID="sectionName">
              <Text style={styles.candidateName}>
                {this.state.candidateCVData?.fullName}
              </Text>
            </View>
          )}
          {this.state.candidateCVData?.shortBio && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Short Bio</Text>
              <Text style={styles.shortBio}>
                {this.state.candidateCVData?.shortBio === "Put your Bio/Summary here." ? "Short bio has not been added for this profile." : this.state.candidateCVData?.shortBio}
              </Text>
            </View>
          )}

          {this.state.candidateCVData?.linkedlin !== "" &&
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>LinkedIn Profile</Text>
              <TouchableOpacity onPress={() => {
                Linking.openURL(this.state.candidateCVData?.linkedlin);
              }}>
                <Text style={{
                  color: 'blue', textDecorationLine: 'underline',
                  fontSize: Scale(12),
                  fontWeight: "400",
                  marginTop: Scale(8),
                }}>{this.state.candidateCVData?.linkedlin}</Text>
              </TouchableOpacity>
            </View>
          }

          {this.state.candidateCVData?.workExperiences && (
            <View style={styles.sectionContainer}>
              <Text style={styles.sectionTitle}>Work Experience</Text>
              <View style={styles.workExperienceContainer}>
                <FlatList
                  testID="candidateCVData"
                  data={this.state.candidateCVData?.workExperiences}
                  renderItem={({ item, index }) => this.renderItem(item, index)}
                  showsVerticalScrollIndicator={false}
                  scrollEnabled={false}
                />
              </View>
            </View>
          )}
          {this.videoCvPart()}
          {this.renderSTCWCertificates()}
          {this.renderTrainingCertificate()}
          {this.renderFooter()}
          {this.popUpModel()}
          {this.renderCVDownloadSuccessMessage()}
        </ScrollView>
      </ImageBackground>
    );
    // Customizable Area End
  }
}
// Customizable Area Start
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFCF7",
  },
  safeareaview: {},
  safeimage: {
    height: Scale(140),
    width: "100%",
    borderBottomLeftRadius: Scale(20),
    borderBottomRightRadius: Scale(20),
    justifyContent: "center",
    paddingTop: Scale(40),
  },
  safeView: {
    flexDirection: "row",
    height: Scale(150),
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: Scale(-30),
    marginHorizontal: Scale(20),
  },
  hearderTitle: { fontSize: Scale(24), fontWeight: "700", color: "#FCFFF5" },
  backarrow: {
    height: Scale(24),
    width: Scale(24),
    resizeMode: "cover",
  },
  sectionTitle: {
    fontSize: Scale(14),
    fontWeight: "700",
    color: "#193441",
  },
  sectionContainer: {
    paddingHorizontal: Scale(24),
    marginTop: Scale(24),
  },
  candidateName: {
    fontSize: Scale(32),
    color: "#193441",
  },
  shortBio: {
    fontSize: Scale(12),
    fontWeight: "400",
    color: "#193441",
    marginTop: Scale(8),
  },
  skillsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: Scale(8),
  },
  skillWrapper: {
    marginTop: Scale(8),
    marginRight: Scale(8),
    borderRadius: Scale(24),
    backgroundColor: "#91AA9D80",
    paddingVertical: Scale(6),
    paddingHorizontal: Scale(16),
  },
  skill: {
    fontSize: Scale(10),
    fontWeight: "400",
    color: "#193441",
  },
  workExperienceContainer: {
    marginTop: Scale(12),
  },
  workExperience: {
    borderLeftWidth: Scale(4),
    borderColor: "#91AA9D",
    padding: Scale(20),
    backgroundColor: "#91AA9D1A",
    marginBottom: Scale(16),
  },
  experienceTitleAndDate: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  experienceTitle: {
    color: "#193441",
    fontSize: Scale(20),
    fontWeight: "700",
  },
  experienceDate: {
    color: "#193441",
    fontSize: Scale(12),
    fontWeight: "600",
  },
  experienceShipType: {
    color: "#193441",
    fontSize: Scale(12),
    fontWeight: "600",
    marginTop: Scale(8),
  },
  experienceDescription: {
    color: "#193441",
    fontSize: Scale(12),
    fontWeight: "300",
    marginTop: Scale(10),
  },
  footerContainer: {
    flexDirection: "row",
    paddingBottom: Scale(24),
  },
  rejectButton: {
    borderWidth: Scale(1),
    borderRadius: Scale(15),
    borderColor: "#193441",
    backgroundColor: "#FFFCF7",
    flex: 2,
    padding: Scale(10),
    justifyContent: "center",
    alignItems: "center",
  },
  rejectText: {
    color: "#193441",
    fontSize: Scale(18),
    fontWeight: "400",
  },
  acceptButton: {
    borderWidth: Scale(1),
    borderRadius: Scale(15),
    borderColor: "#3E606F",
    backgroundColor: "#3E606F",
    flex: 3,
    padding: Scale(10),
    marginLeft: Scale(8),
    justifyContent: "center",
    alignItems: "center",
  },
  acceptText: {
    color: "#FFFCF7",
    fontSize: Scale(18),
    fontWeight: "400",
  },
  popUpView: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "#00000060" },
  popUpSubView: { width: Scale(320), justifyContent: "space-around", height: Scale(150), borderRadius: Scale(15), alignItems: "center", backgroundColor: "#fff" },
  rightImg: { width: 50, height: 50, alignSelf: 'center', marginBottom: Scale(15) },
  messageTxt: { fontSize: 14, fontWeight: '600' },
  loadingIcon: {
    position: "absolute",
    width: "100%",
    height: "100%",
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
    backgroundColor: "rgba(0,0,0,0.3)"
  },
  downloadButtonIcon:{
    height: Scale(24),
    width: Scale(24),
    resizeMode: "cover",
    marginTop: Scale(6)
  },
  stcwDownloadButton:{ bottom: Scale(17), right: Scale(25), position: 'absolute' },
  fileViewBox:{ 
    height: Scale(56),
    width: "100%", 
    alignSelf: 'center',
    borderColor: '#3E606F',
    borderWidth: 2, 
    marginTop: Scale(15), 
    borderRadius: Scale(12) 
  },
  mainLogoImage:{ 
    height: Scale(56),
    width: Scale(48), 
    bottom: Scale(2), 
    right: Scale(2) 
  },
  pdfLogoIcon:{ 
    height: Scale(17.6), 
    width: Scale(24),
    bottom: Scale(17),
    right: Scale(2),
    position: 'absolute',
    left: Scale(11)
  },
  stcwMainView: {
    width: "88%",
    alignSelf: 'center',
    marginTop: Scale(5)
  },
  fileNameView: {
    position: 'absolute',
    marginLeft: Scale(65),
    top: Scale(10)
  },
  fileNameText: {
    fontSize: Scale(13.5),
    fontWeight: "bold"
  },
  PDFView: {
    height: Scale(53),
    width: Scale(45),
    borderTopLeftRadius: 12,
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
});
// Customizable Area End