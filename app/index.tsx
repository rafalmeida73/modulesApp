import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useState } from "react";
import { Alert, Button, Image, Text, View } from "react-native";
import { useMMKVString } from "react-native-mmkv";
import {
  addDataListener,
  GalaxiesView,
  getDeviceInfo,
  loadDummyUser
} from "../modules/galaxies";

export default function ImagePickerExample() {
  const [image, setImage] = useState<string | null>(null);
  const [username, setUsername] = useMMKVString("user.name");
  const [deviceModel, setDeviceModel] = useState<string | null>(null);
  const [appVersion, setAppVersion] = useState<string | null>(null);

  useEffect(() => {
    const info = getDeviceInfo();
    setDeviceModel(info.deviceModel);
    setAppVersion(info.appVersion);
  }, []);

  useEffect(() => {
    const subscription = addDataListener((value: { data: any }) => {
      console.log("Data received", value);
      Alert.alert("User loaded", `User: ${value.data.name}`);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  const pickImage = async () => {
    // No permissions request is necessary for launching the image library
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setImage(result.assets[0].uri);
    }
  };

  return (
    <View style={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
      <Button title="Pick an image from camera roll" onPress={pickImage} />
      {image && (
        <Image source={{ uri: image }} style={{ width: 200, height: 200 }} />
      )}
      <Text>Username: {username}</Text>
      <Button
        title="Set username"
        onPress={() => setUsername("Galaxies course")}
      />
      <Text>Device model: {deviceModel}</Text>
      <Text>App version: {appVersion}</Text>
      <Button title="Load dummy user" onPress={loadDummyUser} />
      <GalaxiesView
        greeting="With love from Galaxies 🚀"
        style={{
          width: 200,
          height: 200,
        }}
      />
      {/* <Text>API key: {getApiKey()}</Text> */}
    </View>
  );
}
