import { Pressable, Text, View } from 'react-native';
import { Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

export default function HomeScreen() {
  
  const { width } = Dimensions.get('window');
  return (
    <View style={{ flex: 1, backgroundColor: '#ffe4e1', alignItems: 'center', justifyContent: 'flex-start', paddingTop: width * 0.06 }}>
      <View style={{ backgroundColor: '#ffb347', borderRadius: 18, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, elevation: 4, width: width * 0.9, alignItems: 'center', padding: width * 0.04, marginTop: width * 0.12 }}>
        <Image source={require('../../assets/images/keith.png')} style={{ width: width * 0.45, height: width * 0.45, borderRadius: width * 0.225, marginBottom: width * 0.03, borderWidth: 3, borderColor: '#a7c7e7' }} />
        <Text style={{ fontSize: width * 0.07, fontWeight: 'bold', color: '#2d3a4a', textAlign: 'center', marginBottom: width * 0.01 }}>Keith Ayuman</Text>
        <Text style={{ color: '#6b7280', fontSize: width * 0.035, textAlign: 'center', marginBottom: width * 0.02 }}>
          "Live for the adventure."
        </Text>
      </View>
      <View style={{ backgroundColor: '#a7c7e7', borderRadius: 14, width: width * 0.9, marginTop: width * 0.12, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>About Keith</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Mhea loves gaming, driving, and meeting new people. She believes in enjoying every moment and staying active. Her adventurous spirit keeps her motivated and always ready for something new. She likes playing racing games, going on road trips, and hanging out with friends. Mhea is also into photography, capturing moments wherever she goes. She thinks life is best when shared with others and filled with laughter.
        </Text>
      </View>
      <View style={{ backgroundColor: '#b5ead7', borderRadius: 14, width: width * 0.9, marginTop: width * 0.04, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>Personal Info</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Date of birth: December 5, 2004{"\n"}
          Phone: 09608592830{"\n"}
          Email: KeithAyumanl@gmail.com
        </Text>
      </View>
      <Pressable onPress={() => router.push('/home')} style={{ marginTop: width * 0.06, backgroundColor: '#ffb347', borderRadius: 12, paddingVertical: width * 0.03, paddingHorizontal: width * 0.2, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#fff', fontSize: width * 0.045, fontWeight: 'bold' }}>Go to Home</Text>
      </Pressable>
    </View>
  );
}
