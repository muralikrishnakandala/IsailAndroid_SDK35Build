//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View, ImageBackground, FlatList, Image, Text, TouchableOpacity, Dimensions,
    StyleSheet, Modal
} from "react-native";
import Scale from "../../../../components/src/Scale";
import { SearchBar } from 'react-native-elements';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
const { height } = Dimensions.get("window")
import * as IMG_CONST from '../assets';
import {
    MenuProvider,
    Menu,
    MenuTrigger,
    MenuOptions,
    MenuOption,
} from 'react-native-popup-menu';
// Customizable Area End

import RecruiterListedJobController, {
    Props,
} from "./RecruiterListedJobController";

export default class RecruiterListedJob extends RecruiterListedJobController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    topHeadingRecListedJob = () => {
        const userFullName = this.state.firstName + " " + this.state.lastName
        const today = new Date();
        const curHr = today.getHours();
        let greeting;
        /* istanbul ignore next */
        if (curHr < 12) {
            greeting = "Good Morning,"
        } else if (curHr < 18) {
            greeting = "Good Afternoon,"
        } else {
            greeting = "Good Night,"
        }
        return (
            <View style={styles.topHeading}>
                <Text style={styles.headingText}>{greeting} {"\n"}{userFullName}</Text>
                <TouchableOpacity testID="RecruiterNotifications" activeOpacity={0.7} style={styles.bellIconView} onPress={() => this.props.navigation.navigate("RecruiterNotifications")}>
                    <FontAwesome name="bell-o" size={Scale(20)} color="#000" />
                </TouchableOpacity>

            </View>
        )
    }

    searchBarListedJob = () => {
        return (
            <View style={{}}>
                <SearchBar
                    testID="SearchBar"
                    containerStyle={styles.searchBarContainerStyle}
                    inputContainerStyle={styles.searchInputContainerStyle}
                    lightTheme round
                    placeholder="Search your listings or candidates"
                    value={this.state.search}
                    onChangeText={(text: string) => this.searchFilterFunctionlisted(text)}
                    clearIcon={false}
                    searchIcon={false}
                    cancelButton={false}
                />
            </View>
        )
    }


    /* istanbul ignore next */
    popUpModel = () => {
        return (
            <Modal
                testID="Modal"
                animationType="fade"
                transparent={true}
                visible={this.state.modalVisiblePopUp}
                onRequestClose={() => {
                    this.setState({ modalVisiblePopUp: false });
                }}
            >
                <View style={{ flex: 1, backgroundColor: "#00000060", justifyContent: "center", alignItems: "center" }}>
                    <View style={{ flexDirection: 'column', width: Scale(320), height: Scale(150), padding: Scale(10), backgroundColor: "#fff", borderRadius: Scale(15), justifyContent: "space-around" }}>
                        <View style={{ marginLeft: Scale(17) }}>
                            <Text style={{ fontSize: Scale(18), color: "#193441", fontWeight: '700' }}>Remove Listing?</Text>
                        </View>
                        <View style={{ marginLeft: Scale(17) }}>
                            <Text style={{ fontSize: 14, fontWeight: '400', color: '#79888D' }}>Are you sure if you want to remove your job posting?</Text>
                        </View>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-around', width: "90%", alignSelf: 'center' }}>
                            <TouchableOpacity activeOpacity={0.6} style={{ width: "45%", height: Scale(40), borderWidth: 1, borderRadius: Scale(13), justifyContent: 'center', borderColor: "#79888D" }} onPress={() => this.setState({ modalVisiblePopUp: false })}>
                                <Text style={{ alignSelf: 'center', color: '#79888D' }}>Cancel</Text>
                            </TouchableOpacity>

                            <TouchableOpacity activeOpacity={0.6} style={{ width: "45%", height: Scale(40), backgroundColor: '#FF6A6A', borderRadius: Scale(13), justifyContent: 'center' }} onPress={this.onRemoveConfirmPress}>
                                <Text style={{ alignSelf: 'center', color: '#fff' }}>Remove</Text>
                            </TouchableOpacity>

                        </View>
                    </View>
                </View>
            </Modal>
        )
    }

    /* istanbul ignore next */
    clickItem = (item) => {
        this.setState({ modalVisible: true })
        this.CandidatesModelButton(item)
    }
    /* istanbul ignore next */
    renderVerticalItem = (item: any) => {
        return (
            <TouchableOpacity style={styles.renderVerticalItemMain} activeOpacity={0.7} onPress={() => this.clickItem(item)}>
                <View style={styles.jobTitleMainContainer}>
                    <View style={styles.jobTitleMain1}>
                        {
                            item.id % 2 == 0 ?
                                <View style={[styles.verticalJobIconMainView, { backgroundColor: item.id % 2 == 0 ? "#2A4E57" : "#FFFFFF" }]}>
                                    {0 && item?.attributes?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting_icon?.url }} style={{ 
                                        height:50,
                                        width:51,
                                        borderRadius: 50,
                                    }} /> // need to change the later
                                        : <Image source={IMG_CONST.image_jobicon} style={styles.image_jobicon} />}
                                </View> :
                                <View style={[styles.verticalShipIconMainView, { backgroundColor: item.id % 2 == 0 ? "#2A4E57" : "#FFFFFF" }]}>
                                    {0 && item?.attributes?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting_icon?.url }} style={{
                                        height:50,
                                        width:51,
                                        borderRadius: 50,
                                    }} />: //need to change later 
                                    <Image source={IMG_CONST.Ship1} style={styles.Ship2Image} /> }
                                </View>
                        }
                        <View style={{ flex: 1, left: Scale(10), marginRight: Scale(50) }}>
                            <Text style={styles.jobTitleText1}>{item?.attributes?.job_title}</Text>
                            <Text style={styles.positionLocation}>{item?.attributes?.vessel_type} ・Start {item?.attributes?.starting_condition}</Text>
                        </View>
                    </View>
                    <Menu style={styles.menuStyle}>
                        <MenuTrigger testID="menuTrigger" onPress={() => this.menuTrigger(item)}>
                            <Entypo name="dots-three-vertical" size={Scale(24)} color="#000" />
                        </MenuTrigger>
                        <MenuOptions >
                            <MenuOption>
                                <TouchableOpacity activeOpacity={0.6} style={styles.jobRow} testID="modalVisibleFalse" onPress={this.EditModelButton} >
                                    <Image source={IMG_CONST.editRecruiter} style={styles.ShipJobListingImage} />
                                    <Text style={styles.recruiterJobOptionTxt}>Edit</Text>
                                </TouchableOpacity>
                            </MenuOption>
                            <MenuOption >
                                <TouchableOpacity activeOpacity={0.6} style={styles.jobRow} onPress={this.RemoveListedJobModelButton}>
                                    <Image source={IMG_CONST.deleteRecruiter} style={styles.ShipJobListingImage} />
                                    <Text style={styles.recruiterJobOptionTxt}>Remove</Text>
                                </TouchableOpacity>
                            </MenuOption>
                            <MenuOption>
                                <TouchableOpacity activeOpacity={0.6} style={styles.jobRow} onPress={this.gotoCondidate}>
                                    <Image source={IMG_CONST.condiRecruiter} style={styles.ShipJobListingImage} />
                                    <Text style={styles.recruiterJobOptionTxt}>Candidates</Text>
                                </TouchableOpacity>
                            </MenuOption>
                        </MenuOptions>
                    </Menu>
                </View>

                <View style={styles.salaryRangeMain}>
                    <Text style={styles.salaryRangeText}>{item?.attributes?.currency} {item?.attributes?.salary_range}<Text style={styles.monthText}>/mo</Text></Text>
                </View>
            </TouchableOpacity>
        )
    }

    renderSeparator = () => (
        <View style={styles.renderSeparatorCss} />
    );

    /* istanbul ignore next */
    flatListDataRecListedJob = () => {
        return (
            <MenuProvider >
                <View style={styles.menuItems}>
                    <View style={styles.flatListMain}>
                        <View style={styles.jobTitleMain}>
                            <Text style={styles.jobTitleText}>Your Job Listings</Text>
                        </View>
                        <FlatList
                            style={styles.flatListStyle}
                            testID="btnFlatlist"
                            contentContainerStyle={styles.contentContainerStyle}
                            showsVerticalScrollIndicator={false}
                            data={this.state.VerticalDataArray}
                            renderItem={({ item }) => this.renderVerticalItem(item)}
                            ItemSeparatorComponent={() => this.renderSeparator()}
                        />
                    </View>
                </View>
            </MenuProvider>
        )
    }
    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (
            <>
                <SafeAreaView style={styles.mainContainer0}>
                    <ImageBackground source={require('../../assets/Background.png')} resizeMode="cover" style={{ flex: 1 }}>
                        {this.topHeadingRecListedJob()}
                        {this.searchBarListedJob()}
                        {this.flatListDataRecListedJob()}
                        {this.popUpModel()}
                    </ImageBackground>
                </SafeAreaView>
            </>
        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    mainContainer0: {
        flex: 1,
        backgroundColor: '#F7F4ED'
    },
    flatListStyle: { flex: 1 },
    ShipJobListingImage: {
        height: Scale(14),
        width: Scale(14),
        borderRadius: 50,
        marginTop: Scale(5.5),
    },
    contentContainerStyle: { paddingBottom: 120 },
    menuStyle: { right: Scale(25), bottom: Scale(10) },
    headingText: {
        fontSize: Scale(16),
        fontWeight: "800"
    },
    topHeading: {
        height: height / 8,
        flexDirection: 'row',
        justifyContent: "space-between",
        width: "90%",
        alignSelf: 'center',
        alignItems: 'center',
    },
    bellIconView: {
        height: Scale(42),
        width: Scale(42), borderColor: '#000',
        borderWidth: 1,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center'
    },
    menuItems: { width: '100%', alignSelf: 'center', flex: 1 },
    jobTitleMain: {
        height: Scale(90),
        justifyContent: 'center',
        width: "90%",
        alignSelf: 'center',
    },
    recruiterJobOptionTxt: {
        fontSize: Scale(13),
        color: "#3E606F",
        marginLeft: Scale(3),
        fontWeight: "600",
        padding: Scale(3),
    },
    jobTitleText: {
        fontSize: Scale(32),
        fontWeight: "700",
        color: "#193441"
    },
    jobRow: {
        flexDirection: 'row'
    },
    //searchBar


    searchInputContainerStyle: {
        alignSelf: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(10),
        height: Scale(39)
    },
    searchBarContainerStyle: {
        backgroundColor: '#FFFFFF',
        borderRadius: Scale(16),
        width: '90%',
        alignSelf: 'center',
        borderColor: 'transparent',
    },

    //FlatList Css
    flatListMain: {
        width: '100%',
        alignSelf: 'center',
        flex: 1
    },

    jobTitleMainContainer: {
        width: "95%",
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: Scale(10),
        padding: Scale(3)
    },
    renderSeparatorCss: {
        height: Scale(25)
    },
    renderVerticalItemMain: {
        width: '90%',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        justifyContent: 'space-around',
        alignSelf: 'center'
    },
    jobTitleMain1: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },

    jobTitleText1: {
        fontWeight: '900',
        fontSize: Scale(16),
        color: '#000'
    },
    positionLocation: {
        fontSize: Scale(13),
        color: '#000',
        top: Scale(3)
    },
    monthText: {
        color: '#A2A5A9'
    },
    salaryRangeMain: {
        width: "90%",
        alignSelf: 'center',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Scale(5)
    },
    salaryRangeText: {
        color: '#000',
        fontSize: Scale(18),
        fontWeight: '700'
    },

    verticalJobIconMainView: {
        height: Scale(50),
        width: Scale(50),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',marginTop:Scale(5)
    },

    image_jobicon: {
        height: Scale(50),
        width: Scale(63),
        borderRadius: 50
    },
    verticalShipIconMainView: {
        height: Scale(40),
        width: Scale(42),
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    Ship2Image: {
        height: Scale(45),
        width: Scale(43),
        borderRadius: 50,
    },
})
// Customizable Area End