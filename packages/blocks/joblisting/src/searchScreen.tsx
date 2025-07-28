//@ts-nocheck
import React from "react";

// Customizable Area Start
import {
    SafeAreaView,
    View, ImageBackground, FlatList, Image, Text, TouchableOpacity, Dimensions,
    StyleSheet, Modal, Alert, Share
} from "react-native";
import Scale from "../../../components/src/Scale";
import { SearchBar } from 'react-native-elements';
import RangeSlider from 'rn-range-slider';
import Fontisto from 'react-native-vector-icons/Fontisto';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { ScrollView } from "react-native-gesture-handler"
import Feather from 'react-native-vector-icons/Feather';
import { Modalize } from 'react-native-modalize'
import { ActivityIndicator, TextInput } from 'react-native-paper';
import dynamicLinks from '@react-native-firebase/dynamic-links';
import * as IMG_CONST from './assets'
const { height, width } = Dimensions.get("window")
// Customizable Area End

import SearchScreenController, {
    Props,
} from "./searchScreenController";

export default class SearchScreen extends SearchScreenController {
    constructor(props: Props) {
        super(props);
        // Customizable Area Start
        // Customizable Area End
    }

    modalRef = React.createRef();
    /* istanbul ignore next */
    openActionSheet = () => {
        this.modalRef.current?.open();
    };
    /* istanbul ignore next */
    closeActionSheet = () => {
        this.modalRef.current?.close();
    };

    /* istanbul ignore next */
    searchBarSearchScreen = () => {
        return (
            <View style={{ marginTop: Scale(25) }}>
                <SearchBar
                    testID="SearchBar"
                    lightTheme round
                    placeholder="Type your preferred job..."
                    value={this.state.search}
                    containerStyle={styles.containerSearchBar}
                    inputContainerStyle={styles.searchBarInput}
                    onChangeText={(text: string) => this.searchFilterFunction(text)}
                    clearIcon={false}
                    searchIcon={{
                        size: 30, position: 'absolute', left: Scale(320), top: Scale(6)
                    }}
                    cancelButton={false}
                />
            </View>
        )
    }

    filterComponent = () => {
        return (
            <View style={{ height: Scale(80), width: "90%", alignSelf: 'center' }}>
                <FlatList
                    testID="btnFlatlist1"
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    legacyImplementation={false}
                    data={this.state.horizontalFilters}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        return (
                            <>
                                {/* istanbul ignore next */
                                    (item?.id == 1 ?
                                        <TouchableOpacity activeOpacity={0.8} style={{ marginHorizontal: Scale(4), padding: Scale(15), height: Scale(60), alignSelf: 'center' }} testID='btnOpenActionSheet' onPress={() => this.openActionSheet()}>
                                            <Image source={item?.imaged} style={{ height: Scale(30), width: Scale(30) }} />
                                        </TouchableOpacity>
                                        :
                                        <TouchableOpacity activeOpacity={0.8} style={{ marginHorizontal: Scale(4), borderRadius: 12, padding: Scale(13), backgroundColor: '#3E606F', height: Scale(45), alignSelf: 'center' }} testID='btnJobListingFilterData' onPress={() => this.jobListingFilterData(item)}>
                                            <Text style={{ color: "#fff" }}>{item?.title}</Text>
                                        </TouchableOpacity>)
                                }
                            </>

                        )

                    }}
                />
            </View>
        )
    }

    /* istanbul ignore next */
    renderVerticalItem = (item: any) => {
        const isSelected = this.state.selectedItem?.id === item.id;
        const getBackgroundColor = (isSelectedItem) => {
            return isSelectedItem ? "rgba(56, 114, 114, 1)" : '#FFFFFF';
        }
        const containerStyle = {
            width: '90%',
            backgroundColor: getBackgroundColor(isSelected),
            borderRadius: 10,
            justifyContent: 'space-around',
            alignSelf: 'center'
        }
        const getTextColor = () => {
            return isSelected ? "#fff" : '#000';
        }
        return (
            <TouchableOpacity
                onPress={() => {
                    this.setState({ selectedItem: item })
                }}
                style={containerStyle}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', width: '90%', alignSelf: 'center', alignItems: 'center', marginTop: Scale(10) }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', flex: 1 }}>
                        <View style={{ height: Scale(50), width: Scale(50), borderRadius: 50, justifyContent: 'center', alignItems: 'center', backgroundColor: '#CDD5B2' }}>
                            {item?.attributes?.joblisting_icon?.url !== null ? <Image source={{ uri: item?.attributes?.joblisting_icon?.url }} style={{
                                height: 50,
                                width: 51,
                                borderRadius: 50
                            }} />
                                :
                                <Image source={IMG_CONST.image_jobicon} style={{ height: Scale(48), width: Scale(60), borderRadius: 50, }} />}
                        </View>
                        <View style={{ marginLeft: Scale(10), flex: 1 }}>
                            <Text style={{ fontWeight: '900', fontSize: Scale(14), color: getTextColor() }}>{item?.attributes?.job_title}</Text>
                            <Text style={{ fontSize: Scale(13), color: getTextColor(), top: Scale(3) }}>{item?.attributes?.vessel_type}・Start {item?.attributes?.starting_condition}</Text>
                        </View>
                    </View>

                    {isSelected ?
                        <TouchableOpacity style={{ bottom: Scale(10), right: Scale(5), flexDirection: "row", alignItems: 'center' }}>
                            {item.type === "advertisement" && <>
                                <MaterialIcons name="report" size={Scale(26)} color="rgba(252, 255, 245, 0.6)" />
                                <Text style={{ fontSize: Scale(14), fontWeight: "600", color: "rgba(252, 255, 245, 0.6)", marginLeft: 2 }}>Ad</Text>
                            </>}
                        </TouchableOpacity> :
                        <TouchableOpacity style={{ bottom: Scale(10), marginRight: Scale(5) }} onPress={() => { this.onJobShareSearchScreen(item.id) }}>
                            <Fontisto name="share" size={Scale(26)} color="#000" />
                        </TouchableOpacity>
                    }
                </View>

                <View style={{ flexDirection: 'row', width: '90%', alignSelf: 'center', marginTop: Scale(5) }}>
                    <View style={{ padding: Scale(10), backgroundColor: isSelected ? "#749799" : "#EFF1E5", borderRadius: 10, justifyContent: 'center' }}>
                        <Text style={{ color: getTextColor(), fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>{item?.attributes?.positions}</Text>
                    </View>

                    {item?.attributes?.industry && <View style={{ padding: Scale(10), backgroundColor: isSelected ? "#749799" : "#EFF1E5", borderRadius: 10, left: Scale(10), justifyContent: 'center' }}>
                        <Text style={{ color: getTextColor(), fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>{item?.attributes?.industry}</Text>
                    </View>}

                    {(item?.attributes?.duration_of_position !== "NA" && item?.attributes?.duration_of_position !== "") &&
                        <View style={{ padding: Scale(10), backgroundColor: isSelected ? "#749799" : "#EFF1E5", borderRadius: 10, left: Scale(20), justifyContent: 'center' }}>
                            <Text style={{ color: getTextColor(), fontSize: Scale(12), fontWeight: '600', alignSelf: 'center' }}>{item?.attributes?.duration_of_position} months</Text>
                        </View>
                    }
                </View>

                <View style={{ height: Scale(60), flexDirection: 'row', width: '90%', alignSelf: 'center', alignItems: 'center' }}>
                    <View style={{ flex: 1 }}>
                        <Text style={{ color: isSelected ? "#fff" : '#000', fontSize: Scale(14), fontWeight: '700' }}>{item?.attributes?.currency} {item?.attributes?.salary_range}<Text style={{ color: '#A2A5A9' }}>/mo</Text></Text>
                    </View>
                    {isSelected &&
                        <TouchableOpacity
                            onPress={() => {
                                this.props.navigation.navigate("JobDetails", { listId: item.id })
                            }}
                            style={{ backgroundColor: "#fff", borderRadius: 10, paddingVertical: 6, paddingHorizontal: 18, alignItems: "center", justifyContent: "center" }}>
                            <Text style={{ color: '#000', fontSize: Scale(18), fontWeight: '600' }}>Apply Now</Text>
                        </TouchableOpacity>
                    }
                </View>
            </TouchableOpacity>

        )
    }

    renderSeparator = () => (
        <View style={{ height: Scale(25) }} />
    );

    /* istanbul ignore next */
    renderEmptySearchList = () => (

        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }} >
            <Text style={{ color: "#000", fontSize: 14, fontWeight: 'bold' }}>No Data</Text>
        </View>


    );

    renderFooter = () => {
        return (
            <>
                {this.state.isLoadMore ?
                    (<View style={{ height: Scale(50), width: "100%", justifyContent: 'center' }}>
                        <ActivityIndicator size={"small"} color='#2A4E57' />
                    </View>)
                    : null
                }
            </>
        )
    }

    /* istanbul ignore next */
    flatListData = () => {
        return (
            <View style={{ height: height, width: '100%', alignSelf: 'center', marginTop: Scale(5), flex: 1 }}>
                <View style={{ marginHorizontal: Scale(20), flexDirection: 'row', justifyContent: "space-between" }}>
                    <Text style={styles.searchResultTxt}>Search Results</Text>
                    <TouchableOpacity testID="modalVisibleFalse" onPress={() => this.setState({ modalVisible: true })} style={{ flexDirection: "row" }}>
                        <Text>Sort by</Text>
                        <Feather name="chevron-down" size={Scale(23)} color="#000" />
                    </TouchableOpacity>
                </View>
                <View style={{ top: Scale(10), flex: 1 }}>
                    {this.state.isFetching ?
                        <View style={{ height: Scale(50), width: "100%", justifyContent: 'center' }}>
                            <ActivityIndicator size={"small"} color='#2A4E57' />
                        </View>
                        :
                        <FlatList
                            testID="btnFlatlist"
                            style={{ flex: 1 }}
                            contentContainerStyle={{ paddingBottom: 120 }}
                            ListEmptyComponent={this.renderEmptySearchList}
                            showsVerticalScrollIndicator={false}
                            data={this.state.VerticalDataArray}
                            renderItem={({ item }) => this.renderVerticalItem(item)}
                            ItemSeparatorComponent={() => this.renderSeparator()}
                            onEndReached={this.loadMore}
                            ListFooterComponent={this.renderFooter}
                            bounces={false}
                        />
                    }
                </View>
            </View>
        )
    }
    renderSelectFilterPopupModal = () => {
        const { sortBy } = this.state;
        /* istanbul ignore next */
        return (
            <Modal
                testID="modalVisible"
                animationType="fade"
                transparent={true}
                visible={this.state.modalVisible}
                onRequestClose={() => {
                    this.setState({ modalVisible: false });
                }}
            >
                <View style={{ flex: 1, backgroundColor: "#00000060", alignItems: "flex-end", }}>
                    <View style={{ padding: Scale(11), backgroundColor: "#fff", borderRadius: Scale(15), alignItems: "center", marginTop: Scale(170), right: Scale(20) }}>
                        <View style={{ flexDirection: 'row', borderBottomColor: "#999", borderBottomWidth: 1, width: "100%", alignItems: 'center', padding: Scale(3) }}>
                            <TouchableOpacity testID="modalVisibleFalse" onPress={() => this.setState({ modalVisible: false })} style={{ flexDirection: "row" }}>
                                <Text style={{ fontSize: Scale(13), fontWeight: "bold", marginLeft: Scale(5) }}>Sort by</Text>
                                <Feather name="chevron-down" size={Scale(18)} color="#000" style={{ marginLeft: Scale(3) }} />
                            </TouchableOpacity>
                        </View>

                        {this.state.modalVisible === true &&
                            (<View style={{ marginTop: Scale(4), padding: Scale(5) }}>
                                <TouchableOpacity style={styles.sortOptionView} onPress={() => {
                                    this.setState({ sortBy: 0, modalVisible: false })
                                    this.jobListingData()
                                }}>
                                    {this.state.sortBy === 0 && <Feather name="check" size={Scale(14)} color="#000" style={{ fontWeight: 'bold' }} />}
                                    <Text style={[styles.sortOptionsText, { fontWeight: (sortBy == 0) ? "bold" : '' }]}>Relevance</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.sortOptionView} onPress={() => {
                                    this.setState({ sortBy: 1, modalVisible: false })
                                    this.sortJobListingData("starting_condition")
                                }}>
                                    {this.state.sortBy === 1 && <Feather name="check" size={Scale(14)} color="#000" style={{ fontWeight: 'bold' }} />}
                                    <Text style={[styles.sortOptionsText, { fontWeight: (sortBy == 1) ? "bold" : '' }]}>Start Date</Text>
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.sortOptionView} onPress={() => {
                                    this.setState({ sortBy: 2, modalVisible: false })
                                    this.sortJobListingData("created_at")
                                }}>
                                    {this.state.sortBy === 2 && <Feather name="check" size={Scale(14)} color="#000" style={{ fontWeight: 'bold' }} />}
                                    <Text style={[styles.sortOptionsText, { fontWeight: (sortBy == 2 ? "bold" : '') }]}>Date Posted</Text>
                                </TouchableOpacity>

                            </View>)
                        }
                    </View>
                </View>
            </Modal >
        );
    };
    /* istanbul ignore next */
    renderList = ({ item, filterType }) => {
        const filter = this.state.filters[filterType];
        const isSelected = filter.selectedFilter?.key === item?.key;
        const textStyle = isSelected ? styles.selectedFilterNameTxt : styles.filterNameTxt;
        /* istanbul ignore next */
        return (
            <TouchableOpacity
                style={isSelected ? styles.selectedFilterNameView : styles.filterNameView} testID="btnHandleFilterChange"
                onPress={() => this.handleFilterChange(filterType, item)}
            >
                <Text style={textStyle}>{item?.name}</Text>
            </TouchableOpacity>
        );
    };

    handleSalaryRangeChange = (min: number, max: number) => {
        /* istanbul ignore next */

        const selectedFilter = { minSalary: min, maxSalary: max }
        this.setState((prevState) => ({
            filters: {
                ...prevState.filters,
                salaryRange: {
                    ...prevState.filters['salaryRange'],
                    selectedFilter,
                },
            },
        }));

    };
    /* istanbul ignore next */
    renderFilter = (filterType: any) => {
        if (filterType === 'salaryRange') {
            const { minSalary, maxSalary } = this.state.filters.salaryRange.selectedFilter;
            return (
                <View style={styles.filterContainer}>
                    <Text style={styles.filterTypeTitle}>Salary Range</Text>
                    <View style={{ flexDirection: 'row' }}>
                        <Text style={[styles.filterTypeTitle, { fontWeight: '300' }]}>From </Text>
                        <TextInput
                            style={{ height: Scale(20), alignSelf: 'center', padding: 2, backgroundColor: '#FFFFFF' }}
                            value={minSalary.toString()}
                            keyboardType='numeric'
                            onChangeText={ this.handleMinSalaryChange}
                            autoCapitalize='none'
                            placeholderTextColor='#193441'
                        />
                        <Text style={styles.filterTypeTitle}>k</Text>
                        <Text style={[styles.filterTypeTitle, { fontWeight: '300' }]}> to </Text>
                        <TextInput
                            style={{ height: Scale(20), alignSelf: 'center', padding: 2, backgroundColor: '#FFFFFF' }}
                            value={maxSalary.toString()}
                            keyboardType='numeric'
                            onChangeText={this.handleMaxSalaryChange}
                            autoCapitalize='none'
                            placeholderTextColor='#193441'
                        />
                        <Text style={styles.filterTypeTitle}>k</Text>
                    </View>

                    {<View style={{ marginTop: Scale(16) }}>
                        <RangeSlider
                            testID={'RangeSlider'}
                            style={{ width: '100%', marginBottom: Scale(5) }}
                            min={this.state.filters.salaryRange.filters.minSalary}
                            max={this.state.filters.salaryRange.filters.maxSalary}
                            step={1}
                            floatingLabel
                            renderThumb={() => (
                                <View style={{ width: 22, height: 22, borderRadius: 12, backgroundColor: '#193441' }} />
                            )}
                            renderRailSelected={() => (
                                <View style={{ flex: 1, height: 3, backgroundColor: '#193441' }} />
                            )}
                            renderRail={() => <View style={{ flex: 1, height: 3, backgroundColor: 'gray' }} />}
                            renderLabel={(value) => <Text>{value}</Text>}
                            onValueChanged={this.handleSalaryRangeChange}
                        /></View>}
                </View>
            );
        }
        else {
            const filter = this.state.filters[filterType];
            return (
                <View style={styles.filterContainer}>
                    <Text style={styles.filterTypeTitle}>{filter.type}</Text>
                    <FlatList
                        testID="filtersList"
                        data={filter.filters}
                        renderItem={({ item }) => this.renderList({ item, filterType })}
                        keyExtractor={(item) => item.key}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        scrollEnabled={true}
                    />
                </View>
            );
        }
    };
    /* istanbul ignore next */
    handleMinSalaryChange = (text: string) => {
        let newMinSalary:any;
        if (/^\d+(\.\d*)?$/.test(text)) {
            newMinSalary = parseFloat(text);
        } else {
            newMinSalary = 0;
        }

        newMinSalary = Math.max(0, newMinSalary);
        const newMaxSalary = this.state.filters.salaryRange.selectedFilter.maxSalary;
        const maxAllowedMinSalary = Math.min(newMaxSalary, 10000);
        newMinSalary = Math.min(maxAllowedMinSalary, newMinSalary);

        const newFilters = { ...this.state.filters };
        newFilters.salaryRange.selectedFilter.minSalary = newMinSalary;

        this.setState({ filters: newFilters }, () => {
            this.handleSalaryRangeChange(newMinSalary, newMaxSalary);
        });
    };
    /* istanbul ignore next */
    handleMaxSalaryChange = (text: string) => {
        let newMaxSalary:any;
        if (/^\d+(\.\d*)?$/.test(text)) {
            newMaxSalary = parseFloat(text);
        } else {
            newMaxSalary = 0;
        }
        newMaxSalary = Math.min(10000, newMaxSalary);

        const newFilters = { ...this.state.filters };
        newFilters.salaryRange.selectedFilter.maxSalary = newMaxSalary;
        this.setState({ filters: newFilters }, () => {
            this.handleSalaryRangeChange(newFilters.salaryRange.selectedFilter.minSalary, newMaxSalary);
        });
    };

    /* istanbul ignore next */
    renderFilterModal = () => {
        return (
            <Modalize ref={this.modalRef} adjustToContentHeight={true}>
                <ScrollView style={{ height: Scale(550) }}>
                    <View style={styles.filterView}>
                        <TouchableOpacity testID="btnCloseFilters" onPress={() => this.closeActionSheet()}>
                            <Image source={IMG_CONST.Backbutton_img} style={styles.backImg} />
                        </TouchableOpacity>
                        <Text style={styles.filterTitle}>  Filter</Text>
                        <TouchableOpacity testID="btnReset" onPress={this.resetFilters}>
                            <Text style={styles.resetTxt}>Reset</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.content}>
                        {this.renderFilter('openPositions')}
                        {this.renderFilter('shipType')}
                        {this.renderFilter('salaryRange')}
                        {this.renderFilter('positionLevel')}
                    </View>
                    <TouchableOpacity testID="btnApplyFilters" style={styles.applyfilterbtn} onPress={() => {
                        this.applyFilter();
                        this.closeActionSheet();
                    }} >
                        <Text style={styles.applyfiltertxt}>Apply Filters</Text>
                    </TouchableOpacity>
                </ScrollView>
            </Modalize>
        );
    };
    handleFilterChange = (filterType, selectedFilter) => {
        /* istanbul ignore next */
        this.setState((prevState) => ({
            filters: {
                ...prevState.filters,
                [filterType]: {
                    ...prevState.filters[filterType],
                    selectedFilter: prevState?.filters?.[filterType]?.selectedFilter === selectedFilter
                        ? null
                        : selectedFilter,
                },
            },
        }));
    };

    resetFilters = () => {
        /* istanbul ignore next */
        this.setState((prevState) => ({
            filters: Object.keys(prevState.filters).reduce((acc, filterType) => {
                acc[filterType] = {
                    ...prevState.filters[filterType],
                    selectedFilter: filterType === "salaryRange" ? { minSalary: 0, maxSalary: 10000 } : "",
                };
                return acc;
            }, {}),
        }));
    };

    /* istanbul ignore next */
    onJobShareSearchScreen = async (idJobSearch) => {
        try {
            const jobSearchDynamicLink = await dynamicLinks().buildLink({
                link: `https://tanujapp.page.link/?link=https://tanujapp.page.link?jobId=${idJobSearch}&apn=com.JobPortalTanuj`,
                domainUriPrefix: "https://tanujapp.page.link",
            });
            const result = await Share.share({
                message: jobSearchDynamicLink,
                title: "JobSearch"
            });
            if (result.action === Share.sharedAction) {
                if (result.activityType) {
                    if (result.activityType === 'com.apple.UIKit.activity.CopyToPasteboard') {
                        Alert.alert('Link copied to clipboard');
                    } else {
                        Alert.alert('Shared with activity type: ' + result.activityType)
                    }
                }
            } else if (result.action === Share.dismissedAction) {
                Alert.alert('dismmised job search');
            }
        } catch (errorJobSearch: any) {
            Alert.alert(errorJobSearch.message);
            this.ShareLinkFail(errorJobSearch)
        }
    };

    render() {
        // Customizable Area Start
        // Merge Engine - render - Start
        return (

            <SafeAreaView style={{ flex: 1, backgroundColor: '#F7F4ED' }} >
                <ImageBackground source={require('../assets/Background.png')} resizeMode="cover" style={{ flex: 1, }}>
                    {this.searchBarSearchScreen()}
                    {this.filterComponent()}
                    {this.flatListData()}
                    {this.renderSelectFilterPopupModal()}
                </ImageBackground>
                {this.renderFilterModal()}
            </SafeAreaView>

        )
        // Customizable Area End
    }
}

// Customizable Area Start
const styles = StyleSheet.create({
    content: {
        padding: 20,
    },
    filterView: {
        flexDirection: "row",
        margin: Scale(20),
        justifyContent: "space-between",
        marginBottom: 0
    },
    filterTitle: {
        color: '#193441',
        fontSize: Scale(18),
        fontWeight: "600"
    },
    resetTxt: {
        color: '#193441',
        fontSize: Scale(14),
        fontWeight: "600"
    },
    backImg: {
        height: Scale(24),
        width: Scale(24),
        tintColor: '#193441'
    },
    filterTypeTitle: {
        color: '#193441',
        fontSize: Scale(18),
        fontWeight: "600",
        marginBottom: Scale(10)
    },
    selectedFilterNameView: { padding: Scale(8), backgroundColor: "#193441", borderRadius: Scale(16), justifyContent: 'center', marginRight: Scale(10) },
    filterNameView: { padding: Scale(8), backgroundColor: "#FCFFF5", borderWidth: 1, borderColor: '#193441', borderRadius: Scale(16), justifyContent: 'center', marginRight: Scale(10) },
    filterNameTxt: { color: "#193441", marginHorizontal: Scale(6) },
    selectedFilterNameTxt: { color: "#FCFFF5", marginHorizontal: Scale(6) },
    filterContainer: {
        flexDirection: 'column',
        paddingHorizontal: 10,
        paddingVertical: 15,
    },
    filterListWrapper: {
        marginVertical: Scale(6)
    },
    applyfilterbtn: {
        height: Scale(55),
        width: '85%',
        alignSelf: 'center',
        borderRadius: Scale(12),
        backgroundColor: "#3E606F",
        marginBottom: Scale(20),
        alignItems: 'center',
        justifyContent: 'center',
    },
    applyfiltertxt: {
        fontSize: Scale(18),
        fontWeight: '400',
        color: '#fff'
    },
    searchResultTxt: {
        fontSize: Scale(20),
        fontWeight: '700',
        color: "#193441"
    },
    sortOptionsText: { fontSize: Scale(13), textAlign: "left", marginTop: Scale(2) },
    sortOptionView: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end' },
    containerSearchBar: {
        backgroundColor: '#FFFFFF', borderRadius: Scale(24), width: '95%', alignSelf: 'center', borderColor: 'transparent'
    },
    searchBarInput: {
        alignSelf: 'center', backgroundColor: '#FFFFFF', borderRadius: Scale(10), height: Scale(39)
    },
})
// Customizable Area End
