import { ScrollView, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import {
  Appbar,
  Avatar,
  Button,
  Card,
  Checkbox,
  Chip,
  Dialog,
  FAB,
  Portal,
  RadioButton,
  Snackbar,
  Switch,
  TextInput,
  ActivityIndicator,
  AnimatedFAB,
  SegmentedButtons,
  List
} from "react-native-paper";

const TestPaper = () => {
  const [radioValue, setRadioValue] = useState("");
  const [isChecked, setIsChecked] = useState<boolean>();
  const [isSwitchedOn, setIsSwitchedOn] = useState<boolean>();
  useEffect(() => {
    console.log(radioValue);
  }, [radioValue]);
  useEffect(() => {
    console.log("switched value:", isSwitchedOn);
  }, [isSwitchedOn]);
  const [value, setValue] = useState<string>("walk");
  const [visible, setVisible] = useState(true);
  return (
    <ScrollView>
      <Appbar.Header>
        <Appbar.Content title="Paper Components" />
      </Appbar.Header>
      <Card className="mx-10 my-10">
        <Card.Title title="Hello world" />
        <Card.Content>
          <Text className="text-center">this is Vaishnavi</Text>
        </Card.Content>
        <Card.Actions>
          <Button
            onPress={() => {
              console.log("PRESSED");
            }}
          >
            Click me
          </Button>
        </Card.Actions>
      </Card>
      <View className="mx-10">
        <TextInput label="User name" placeholder="Enter some text...." />
      </View>
      <Checkbox
        status={isChecked ? "checked" : "unchecked"}
        onPress={() => setIsChecked(!isChecked)}
      />
      <RadioButton.Group value={radioValue} onValueChange={setRadioValue}>
        <RadioButton.Item label="Female" value="female"></RadioButton.Item>
        <RadioButton.Item label="Male" value="male"></RadioButton.Item>
        <RadioButton.Item label="Others" value="other"></RadioButton.Item>
      </RadioButton.Group>
      <Switch value={isSwitchedOn} onValueChange={setIsSwitchedOn}></Switch>
      <Chip onPress={() => console.log("pressed")} avatar>
        Show Dialog
      </Chip>
      <Avatar.Icon size={40} icon={"account"} />
      <Snackbar
        visible={visible}
        duration={3000}
        onDismiss={() => setVisible(false)}
      >
        This is a snack bar
      </Snackbar>
      <Portal>
        <Dialog
          visible={isChecked ? true : false}
          onDismiss={() => setIsChecked(!isChecked)}
        >
          <Dialog.Title>Hello</Dialog.Title>
          <Dialog.Content>
            <Text>This is a text</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Text>Action</Text>
          </Dialog.Actions>
        </Dialog>
      </Portal>
      <ActivityIndicator animating={false} color="green" />
      <SegmentedButtons
        value={value}
        onValueChange={setValue}
        buttons={[
          {
            value: "walk",
            label: "Walking",
          },
          {
            value: "train",
            label: "Transit",
          },
          { value: "drive", label: "Driving" },
        ]}
      />
    </ScrollView>
  );
};

export default TestPaper;

const styles = StyleSheet.create({});
