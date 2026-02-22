import { Pressable, Text, View } from 'react-native';
import { Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { width } = Dimensions.get('window');
  return (
    <View style={{ flex: 1, backgroundColor: '#e0f7fa', alignItems: 'center', justifyContent: 'flex-start', paddingTop: width * 0.06 }}>
      <View style={{ backgroundColor: '#9575cd', borderRadius: 18, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, elevation: 4, width: width * 0.9, alignItems: 'center', padding: width * 0.04, marginTop: width * 0.12 }}>
        <Image source={require('../../assets/images/joanna.png')} style={{ width: width * 0.45, height: width * 0.45, borderRadius: width * 0.225, marginBottom: width * 0.03, borderWidth: 3, borderColor: '#a7c7e7' }} />
        <Text style={{ fontSize: width * 0.07, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: width * 0.01 }}>Joanna Quinanola</Text>
        <Text style={{ color: '#ede7f6', fontSize: width * 0.035, textAlign: 'center', marginBottom: width * 0.02 }}>
          "Logic is my superpower."
        </Text>
      </View>
      <View style={{ backgroundColor: '#ffb347', borderRadius: 14, width: width * 0.9, marginTop: width * 0.12, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>About Joanna</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Joanna enjoys solving tough problems and making things work smoothly. Her passion for back-end coding makes her a reliable teammate and a creative thinker. She likes learning new frameworks, debugging code, and collaborating with friends on projects. Outside of tech, Joanna loves reading mystery novels, playing chess, and baking sweet treats. She believes that every bug is just a puzzle waiting to be solved.
        </Text>
      </View>
      <View style={{ backgroundColor: '#b5ead7', borderRadius: 14, width: width * 0.9, marginTop: width * 0.04, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>Personal Info</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Date of birth: May 3, 2004{"\n"}
          Phone: 09272626017{"\n"}
          Email: JoannaQuinanola@gmail.com
        </Text>
      </View>
      <Pressable onPress={() => router.push('/home')} style={{ marginTop: width * 0.06, backgroundColor: '#9575cd', borderRadius: 12, paddingVertical: width * 0.03, paddingHorizontal: width * 0.2, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#fff', fontSize: width * 0.045, fontWeight: 'bold' }}>Go to Home</Text>
      </Pressable>
    </View>
  );
}
