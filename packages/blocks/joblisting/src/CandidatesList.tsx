//@ts-nocheck
import { Text, StyleSheet, View, FlatList, Image, TouchableOpacity, ImageBackground } from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import * as IMG_CONST from './assets';
import { SearchBar } from 'react-native-elements';
import CandidatesListController from './CandidatesListController';


interface ICandidateItem {
    id: number
    name: string
    email: string
    status: string
    profile_picture: {
        url: string
    }
    experience_in_years: string
}

// Customizable Area End
export default class CandidatesList extends CandidatesListController {
    // Customizable Area Start
    /* istanbul ignore next */
    renderCandidateItem = (item: ICandidateItem) => {
        console.log(item?.profile_picture?.url, "item?.profile_picture?.url", item?.experience_in_years, item?.status)
        const img = item?.profile_picture?.url;

        return (
            <TouchableOpacity
                style={[
                    styles.boxShadow,
                    {
                        flexDirection: 'row', height: Scale(72), width: '95%', backgroundColor: '#FFFFFF', borderRadius: 10, alignItems: 'center', alignSelf: 'center'
                    }
                ]}
                onPress={() => this.props.navigation.navigate('RecruiterCandidate', { candidateId: item.id, jobId: this.props.route?.params?.jobId, status: item?.status })}
            >
                <Image source={{ uri: img }} style={{ height: Scale(56), width: Scale(56), borderRadius: Scale(21), marginLeft: 8 }} />
                <View style={{ flex: 1, width: "100%", marginHorizontal: 5, flexWrap: "wrap" }}>
                    <Text style={{ fontSize: 14, fontWeight: '700', color: "#000" }}>{item?.name}</Text>
                    <Text style={{ fontSize: 12, fontWeight: '400', color: "#193441" }}>Experience: {item.experience_in_years} years</Text>
                </View>
                <View style={{ paddingVertical: Scale(5), paddingHorizontal: Scale(16), backgroundColor: this.getStatusColor(item.status), borderRadius: 10, marginRight: 18 }}>
                    <Text style={{ fontSize: 10, color: "rgba(25, 52, 65, 1)", fontWeight: "400",textTransform:'capitalize' }}>{item?.status}</Text>
                </View>
            </TouchableOpacity>
        )
    }

    getStatusColor = (status: any) => {
        switch (status) {
            case 'shortlisted':
                return "rgba(155, 203, 133, 1)"
            case "applied":
                return "rgba(245, 185, 103, 1)"
            case "viewed":
                return "rgba(148, 220, 243, 1)"
            case 'rejected':
                return 'rgb(255, 106, 106)'
            default:
                return "rgba(155, 203, 133, 1)"
        }
    }

    renderSeparator = () => (
        <View style={{ height: Scale(16) }} />
    );

    renderEmptyList = () => (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >
            <Text style={{ color: "#000", fontSize: 14, fontWeight: 'bold' }}>No Data</Text>
        </View>
    );

    // Customizable Area End
    /* istanbul ignore next */
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.candidateListContainer}>
                <View>
                    <ImageBackground source={IMG_CONST.image_head} style={styles.headerImgBack} >
                        <View style={styles.headerContainer}>
                            <TouchableOpacity
                                testID='btnCandidateListGoBack'
                                onPress={() => this.props.navigation.goBack()} >
                                <Image source={IMG_CONST.Backbutton_img} style={styles.arrowBack} />
                            </TouchableOpacity>
                            <Text style={styles.hearderTitle}>Candidates</Text>
                            <Text></Text>
                        </View>
                    </ImageBackground>
                </View>
                <View style={{ marginTop: Scale(24) }}>
                    <SearchBar
                        testID="candidateListSearchBar"
                        lightTheme round
                        placeholder="Search Candidates"
                        value={this.state.searchCandidate}
                        containerStyle={[
                            styles.boxShadow,
                            {
                                backgroundColor: '#FFFFFF', borderRadius: Scale(24), width: '95%', alignSelf: 'center', borderColor: 'transparent',
                            }
                        ]}
                        inputContainerStyle={{ alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: Scale(10), height: Scale(39), }}
                        onChangeText={(text: string) => this.searchCandidate(text)}
                        clearIcon={false}
                        searchIcon={{ size: 30, position: 'absolute', left: Scale(320), top: Scale(6) }}
                        cancelButton={false}
                    />
                </View>
                <View style={{ flex: 1, width: "100%", alignSelf: 'center' }}>
                    <FlatList
                        keyExtractor={(item) => item.id}
                        testID="candidateFlatlist"
                        showsVerticalScrollIndicator={false}
                        data={this.state.candidateList.filter((item) => item?.name?.toLowerCase()?.includes(this.state.searchCandidate.toLowerCase()))}
                        renderItem={({ item }) => this.renderCandidateItem(item)}
                        ItemSeparatorComponent={() => this.renderSeparator()}
                        style={{ flex: 1, paddingTop: Scale(32) }}
                        ListEmptyComponent={this.renderEmptyList}
                    />
                </View>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    candidateListContainer: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    headerImgBack: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingTop: Scale(30),
    },
    headerContainer: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderTitle: { fontSize: Scale(24), fontWeight: '700', color: '#FCFFF5', right: 15 },
    arrowBack: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    boxShadow: {
        shadowColor: "#000",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
    }
})
// Customizable Area End