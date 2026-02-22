import { Pressable, Text, View } from 'react-native';
import { Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { width } = Dimensions.get('window');
  return (
    <View style={{ flex: 1, backgroundColor: '#b3cde0', alignItems: 'center', justifyContent: 'flex-start', paddingTop: width * 0.06 }}>
      <View style={{ backgroundColor: '#005b96', borderRadius: 18, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, elevation: 4, width: width * 0.9, alignItems: 'center', padding: width * 0.04, marginTop: width * 0.12 }}>
        <Image source={require('../../assets/images/edrian.png')} style={{ width: width * 0.45, height: width * 0.45, borderRadius: width * 0.225, marginBottom: width * 0.03, borderWidth: 3, borderColor: '#6497b1' }} />
        <Text style={{ fontSize: width * 0.07, fontWeight: 'bold', color: '#fff', textAlign: 'center', marginBottom: width * 0.01 }}>Edrian Arsua</Text>
        <Text style={{ color: '#b3cde0', fontSize: width * 0.035, textAlign: 'center', marginBottom: width * 0.02 }}>
          "Keep moving forward."
        </Text>
      </View>
      <View style={{ backgroundColor: '#6497b1', borderRadius: 14, width: width * 0.9, marginTop: width * 0.12, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#fff', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>About Edrian</Text>
        <Text style={{ color: '#fff', fontSize: width * 0.035, textAlign: 'center' }}>
          Edrian is always ready to solve problems and build cool things. His love for tech and riding keeps him motivated and creative. He enjoys learning new programming languages, tinkering with gadgets, and helping friends with their projects. When he's not coding, you might find him exploring new places on his bike, listening to music, or watching action movies. Edrian believes that every challenge is a chance to grow and improve.
        </Text>
      </View>
      <View style={{ backgroundColor: '#f7cac9', borderRadius: 14, width: width * 0.9, marginTop: width * 0.04, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#005b96', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>Personal Info</Text>
        <Text style={{ color: '#005b96', fontSize: width * 0.035, textAlign: 'center' }}>
          Date of birth: August 1, 2004{"\n"}
          Phone: 09923470748{"\n"}
          Email: EdrianArsua@gmail.com
        </Text>
      </View>
      <Pressable onPress={() => router.push('/home')} style={{ marginTop: width * 0.06, backgroundColor: '#005b96', borderRadius: 12, paddingVertical: width * 0.03, paddingHorizontal: width * 0.2, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#fff', fontSize: width * 0.045, fontWeight: 'bold' }}>Go to Home</Text>
      </Pressable>
    </View>
  );
}
