import React, { useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  Pressable,
  ImageBackground,
  StyleSheet,
} from 'react-native';

import { StoryBrain } from './src/StoryBrain';

const storyBrain = new StoryBrain();

function App() {
  const [, setUpdate] = useState(0);

  const chooseStory = (choiceNumber: number) => {
    storyBrain.nextStory(choiceNumber);
    setUpdate(value => value + 1);
  };

  return (
    <ImageBackground
      source={require('./assets/images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.storyContainer}>
          <Text style={styles.storyText}>{storyBrain.getStoryTitle()}</Text>
        </View>

        <Pressable style={[styles.button, styles.choice1]} onPress={() => chooseStory(1)}>
          <Text style={styles.buttonText}>{storyBrain.getChoice1()}</Text>
        </Pressable>

        {storyBrain.buttonShouldBeVisible() && (
          <Pressable style={[styles.button, styles.choice2]} onPress={() => chooseStory(2)}>
            <Text style={styles.buttonText}>{storyBrain.getChoice2()}</Text>
          </Pressable>
        )}
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { flex: 1, padding: 20 },
  storyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  storyText: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 36,
  },
  button: {
    minHeight: 65,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginVertical: 8,
  },
  choice1: { backgroundColor: '#F44336' },
  choice2: { backgroundColor: '#2196F3' },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold', textAlign: 'center' },
});

export default App;
