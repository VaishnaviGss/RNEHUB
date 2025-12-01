import { StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { useSQLiteContext } from "expo-sqlite";
import { getTodos, setTodos } from "../utils/sql";
import { Todo } from "../types/todos";
import { Button, TextInput } from "react-native-paper";

const SQLiteTest = () => {
  const [value, setValue] = useState("");
  const users = useSQLiteContext();
  const [results, setResults] = useState<Todo[]>();
  function handleSubmit() {
    setTodos(users, value, results ? results.length + 1 : 1);
    getTodos(users).then((data) => setResults(data));
  }
  useEffect(() => {
    getTodos(users).then((data) => setResults(data));
  }, []);

  return (
    <View>
      {results &&
        results.map((item, index) => (
          <View key={index}>
            <Text>
              {item.intValue}.{item.value}
            </Text>
          </View>
        ))}
      <TextInput
        label={"Enter the todo value"}
        value={value}
        onChangeText={setValue}
      />
      <Button onPress={handleSubmit}>Submit</Button>
    </View>
  );
};

export default SQLiteTest;

const styles = StyleSheet.create({});
