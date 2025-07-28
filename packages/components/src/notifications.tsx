import messaging from '@react-native-firebase/messaging';

export const requestUserPermission =async () => {
  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) {
    console.log('Authorization status:', authStatus);
    getFCMToken();
  }
}

 async function getFCMToken () {
    try {
        await messaging().registerDeviceForRemoteMessages();
        const token = await messaging().getToken();
        if (token) {
            console.log("FCM Token:", token);
        } else {
            console.log("No FCM token available.");
        }
    } catch (error) {
        console.error("Error getting FCM token:", error);
    }
};

export const notificationListner = async () =>{
  messaging().onNotificationOpenedApp(remoteMessage => {
    console.log(
      'Notification caused app to open from background state:',
      remoteMessage.notification,
    );
  });

  messaging()
      .getInitialNotification()
      .then(remoteMessage => {
        if (remoteMessage) {
          console.log(
            'Notification caused app to open from quit state:',
            remoteMessage.notification,
          );
        }
      });
      messaging().onMessage(async remoteMessage =>{
        console.log("notification on frogroud state.....",remoteMessage)
      })
}