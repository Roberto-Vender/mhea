import { Pressable, Text, View } from 'react-native';
import { Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { width } = Dimensions.get('window');
  return (
    <View style={{ flex: 1, backgroundColor: '#e0f7fa', alignItems: 'center', justifyContent: 'flex-start', paddingTop: width * 0.06 }}>
      <View style={{ backgroundColor: '#9575cd', borderRadius: 18, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, elevation: 4, width: width * 0.9, alignItems: 'center', padding: width * 0.04, marginTop: width * 0.12 }}>
        <Image source={require('../../assets/images/jesie.png')} style={{ width: width * 0.45, height: width * 0.45, borderRadius: width * 0.225, marginBottom: width * 0.03, borderWidth: 3, borderColor: '#a7c7e7' }} />
        <Text style={{ fontSize: width * 0.07, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: width * 0.01 }}>Jesie hann</Text>
        <Text style={{ color: '#ede7f6', fontSize: width * 0.035, textAlign: 'center', marginBottom: width * 0.02 }}>
          "Design is my game."
        </Text>
      </View>
      <View style={{ backgroundColor: '#ffb347', borderRadius: 14, width: width * 0.9, marginTop: width * 0.12, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>About Jesie</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Jesie loves gaming and designing. She is creative and always finds ways to make things look good. Her focus on user experience makes her a great front-end coder and a fun teammate. Jesie enjoys experimenting with new color palettes, drawing digital art, and streaming gameplay with friends. She also likes listening to music, watching anime, and collecting cute items. Jesie believes that every project is a chance to express herself and make people smile.
        </Text>
      </View>
      <View style={{ backgroundColor: '#b5ead7', borderRadius: 14, width: width * 0.9, marginTop: width * 0.04, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>Personal Info</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Date of birth: December 6, 2002{"\n"}
          Phone: 09615538190{"\n"}
          Email: Jesiehan@gmail.com
        </Text>
      </View>
      <Pressable onPress={() => router.push('/home')} style={{ marginTop: width * 0.06, backgroundColor: '#9575cd', borderRadius: 12, paddingVertical: width * 0.03, paddingHorizontal: width * 0.2, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#fff', fontSize: width * 0.045, fontWeight: 'bold' }}>Go to Home</Text>
      </Pressable>
    </View>
  );
}
