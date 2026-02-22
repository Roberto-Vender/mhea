import { Pressable, Text, View } from 'react-native';
import { Dimensions } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';

export default function HomeScreen() {
  
  const { width } = Dimensions.get('window');
  return (
    <View style={{ flex: 1, backgroundColor: '#f7cac9', alignItems: 'center', justifyContent: 'flex-start', paddingTop: width * 0.06 }}>
      <View style={{ backgroundColor: '#ffb347', borderRadius: 18, shadowColor: '#000', shadowOpacity: 0.15, shadowRadius: 8, elevation: 4, width: width * 0.9, alignItems: 'center', padding: width * 0.04, marginTop: width * 0.12 }}>
        <Image source={require('../../assets/images/claudine.png')} style={{ width: width * 0.45, height: width * 0.45, borderRadius: width * 0.225, marginBottom: width * 0.03, borderWidth: 3, borderColor: '#a7c7e7' }} />
        <Text style={{ fontSize: width * 0.07, fontWeight: 'bold', color: '#2d3a4a', textAlign: 'center', marginBottom: width * 0.01 }}>Claudine Jelou Delema</Text>
        <Text style={{ color: '#6b7280', fontSize: width * 0.035, textAlign: 'center', marginBottom: width * 0.02 }}>
          "Stay curious, stay strong."
        </Text>
      </View>
      <View style={{ backgroundColor: '#a7c7e7', borderRadius: 14, width: width * 0.9, marginTop: width * 0.12, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>About Claudine</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Claudine is curious and creative, always looking for new things to learn. She enjoys exploring different hobbies, from coding projects to art and music. She likes spending time with friends, sharing laughs, and making memories. Her positive attitude helps her face challenges with a smile. Claudine also loves reading fantasy books, drawing, and trying out new recipes. She believes that every day is a chance to discover something new and inspire others.
        </Text>
      </View>
      <View style={{ backgroundColor: '#b5ead7', borderRadius: 14, width: width * 0.9, marginTop: width * 0.04, padding: width * 0.03, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#2d3a4a', fontSize: width * 0.045, fontWeight: 'bold', marginBottom: width * 0.01 }}>Personal Info</Text>
        <Text style={{ color: '#374151', fontSize: width * 0.035, textAlign: 'center' }}>
          Date of birth: August 10, 2004{"\n"}
          Phone: 0915-482-9301{"\n"}
          Email: claudinejeloudelema@gmail.com
        </Text>
      </View>
      <Pressable onPress={() => router.push('/home')} style={{ marginTop: width * 0.06, backgroundColor: '#ffb347', borderRadius: 12, paddingVertical: width * 0.03, paddingHorizontal: width * 0.2, alignItems: 'center', shadowColor: '#000', shadowOpacity: 0.12, shadowRadius: 4, elevation: 2 }}>
        <Text style={{ color: '#fff', fontSize: width * 0.045, fontWeight: 'bold' }}>Go to Home</Text>
      </Pressable>
    </View>
  );
}

