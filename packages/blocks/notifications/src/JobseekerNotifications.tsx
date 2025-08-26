//@ts-nocheck
import {
    Text, StyleSheet, View, ImageBackground, SafeAreaView, TouchableOpacity, Image, FlatList
} from 'react-native'
// Customizable Area Start
import React from 'react'
import Scale from './../../../components/src/Scale';
import JobseekerNotificationController from '../src/JobseekerNotificationsController'
import * as IMG_CONST from './assets';
import moment from "moment";
// Customizable Area End
export default class JobseekerNotification extends JobseekerNotificationController {
    // Customizable Area Start

    jobseekerNotificationHead = () => {
        return (
            <View style={styles.JobseekerNotificationsafeareaview}>
                <ImageBackground source={IMG_CONST.image_head} style={styles.JobseekerNotificationsafeimage} >
                    <View style={styles.safeViewJobseekerNotification}>
                        <TouchableOpacity testID='btnGoBack' onPress={() => this.props.navigation.goBack()} >
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backarrowJobseekerNotification} />
                        </TouchableOpacity>
                        <Text style={styles.hearderTitleJobseekerNotification}>Notifications</Text>
                        <TouchableOpacity></TouchableOpacity>
                    </View>
                </ImageBackground>
            </View>
        )
    }

    formatTimestamp = (dateSequence) => {
        const dateObject = new Date(dateSequence);
        const hours = dateObject.getHours();
        const minutes = dateObject.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const formattedHours = hours % 12 || 12;
        const formattedTime = `${formattedHours}:${minutes < 10 ? '0' : ''}${minutes} ${ampm}`;
        return formattedTime;
      }; 

    /* istanbul ignore next */
    renderGetNotification = (item: any, index: number) => {
        const Createdtime = this.formatTimestamp(item?.attributes?.created_at)
        const CreatedDateJob = moment(item?.attributes?.created_at).utc().fromNow(true) 
        const itemIds = item.id
        const is_read = item?.attributes?.is_read
        return (
            <TouchableOpacity style={[styles.renderNotificationsMainView, { backgroundColor: is_read ? "#FFFFFF80" : "#F4D8D280" }]} testID={"JobSeekerhandleNotificationPress"} onPress={() => {
                this.JobSeekerhandleNotificationPress(itemIds,is_read,item)}}>
                <View style={styles.renderNotificationsMain2View}>
                    <View style={styles.renderNotificationsMain3View}>
                        <View style={{ flexDirection: 'row' }}>
                            <Image source={IMG_CONST.message1} style={styles.ImageStyle} />
                            <View style={styles.titleMessagemain}>
                                <Text style={styles.titleText}>{item?.attributes?.notify_type}</Text>
                                <Text style={styles.messageText}>{item?.attributes?.remarks}</Text>
                            </View>
                        </View>
                        <Text style={{}}>{Createdtime}</Text>
                    </View>
                    <Text style={{alignSelf:'flex-end',left:Scale(20),top:Scale(10),fontWeight:'700'}}>{CreatedDateJob} ago</Text>
                </View>
            </TouchableOpacity>
        )

    }

    jobseekerNotificationFlatList = () => {
        return (
            <>
                <View style={styles.flatListMain_View}>
                    {!this.state.GetNotification && <Text style={styles.noDataAvail}>No Notification Available</Text>}
                    <FlatList
                        testID="btnFlatlist"
                        contentContainerStyle={{ paddingBottom: 20 }}
                        showsVerticalScrollIndicator={false}
                        data={this.state.GetNotification}
                        renderItem={({ item, index }) => this.renderGetNotification(item, index)}
                        bounces={false}
                    />
                </View>
            </>
        )
    }

    // Customizable Area End
    render() {
        // Customizable Area Start
        return (
            <ImageBackground source={IMG_CONST.background_img} style={styles.containerJobseekerNotification}>
                <View style={{ flex: 1 }}>
                    {this.jobseekerNotificationHead()}
                    {this.jobseekerNotificationFlatList()}
                </View>
            </ImageBackground>
        )
        // Customizable Area End
    }
}
// Customizable Area Start
const styles = StyleSheet.create({
    containerJobseekerNotification: {
        flex: 1,
        backgroundColor: '#FFFCF7'
    },
    JobseekerNotificationsafeareaview: {
        marginBottom:Scale(-23)
    },
    JobseekerNotificationsafeimage: {
        height: Scale(130),
        width: "100%",
        borderBottomLeftRadius: Scale(20),
        borderBottomRightRadius: Scale(20),
        justifyContent: 'center',
        alignSelf: 'flex-end',
        paddingTop: Scale(30),
    },
    safeViewJobseekerNotification: {
        flexDirection: 'row',
        height: Scale(130),
        alignItems: 'center',
        justifyContent: 'space-between',
        marginHorizontal: Scale(20),
    },
    hearderTitleJobseekerNotification: {
        fontSize: Scale(24), fontWeight: '700',
        color: '#FCFFF5', right: 15
    },
    backarrowJobseekerNotification: {
        height: Scale(24),
        width: Scale(24),
        resizeMode: 'cover'
    },
    noDataAvail: {
        alignSelf: 'center',
        fontSize: Scale(15),
        fontWeight: 'bold'
    },
    renderNotificationsMainView: {
        padding: Scale(20),
        width: '100%', alignSelf: 'center',
        borderBottomColor: '#CDD4D3',
        borderBottomWidth: 1
    },
    renderNotificationsMain2View: {
        width: '90%',
        alignSelf: 'center'
    },
    renderNotificationsMain3View: {
        flexDirection: "row",
        justifyContent: "space-around",
    },
    ImageStyle: {
        height: Scale(38),
        width: Scale(35),
        top: Scale(7)
    },
    titleMessagemain: {
        width: '83%',
        left: Scale(15)
    },
    titleText: {
        fontSize: Scale(16),
        fontWeight: 'bold'
    },
    messageText: {
        color: '#3E606F',
        fontSize: Scale(15)
    },
    flatListMain_View: {
        flex: 1,
        width: '100%',
        alignSelf: 'center',
        marginTop: Scale(15)
    },
})
// Customizable Area End
