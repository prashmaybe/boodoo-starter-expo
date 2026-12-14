import React from 'react';
import { StyleSheet, View } from 'react-native';
import { BoodooProvider, Button, Card, Text } from 'boodoo/react-native';

export default function App() {
  return (
    <BoodooProvider>
      <View style={styles.container}>
        <Card>
          <Text variant="h2">Boodoo + Expo</Text>
          <Text variant="body">Cross-platform mobile UI with boodoo/react-native.</Text>
          <Button label="Get Started" onPress={() => {}} />
        </Card>
      </View>
    </BoodooProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
});
