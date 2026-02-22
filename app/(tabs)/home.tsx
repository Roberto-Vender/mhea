import { Pressable, Text, View, Dimensions } from 'react-native';
import { Image } from 'react-native';
import { router } from 'expo-router';

export default function HomeScreen() {
  const { width } = Dimensions.get('window');

  return (
    <View style={{ flex: 1, backgroundColor: '#ffcc02', paddingVertical: width * 0.04 }}>

      <View style={{ alignItems: 'center', marginBottom: width * 0.05 }}>
        <Image 
          source={require('../../assets/images/mhea.png')} 
          style={{ width: width * 0.4, height: width * 0.4, borderRadius: 20, borderWidth: 2, borderColor: '#b33771' }}
        />
        <Pressable onPress={() => router.push('/Keith')} style={{ marginTop: width * 0.03 }}>
          <Text style={{ fontSize: width * 0.04, color: '#fff', backgroundColor: '#4e08f1', borderRadius: 25, textAlign: 'center', paddingVertical: width * 0.03, paddingHorizontal: width * 0.06 }}>
            More About Keith 
          </Text>
        </Pressable>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: width * 0.05 }}>
        <View style={{ alignItems: 'center' }}>
          <Image 
            source={require('../../assets/images/jesie.png')} 
            style={{ width: width * 0.4, height: width * 0.4, borderRadius: 20, borderWidth: 2, borderColor: '#b33771' }}
          />
          <Pressable onPress={() => router.push('/jesie')} style={{ marginTop: width * 0.02 }}>
            <Text style={{ fontSize: width * 0.04, color: '#fff', backgroundColor: '#df1a9d', borderRadius: 25, textAlign: 'center', paddingVertical: width * 0.03, paddingHorizontal: width * 0.06 }}>
              More About Jesie
            </Text>
          </Pressable>
        </View>

        <View style={{ alignItems: 'center' }}>
          <Image 
            source={require('../../assets/images/claudine.png')} 
            style={{ width: width * 0.4, height: width * 0.4, borderRadius: 20, borderWidth: 2, borderColor: '#b33771' }}
          />
          <Pressable onPress={() => router.push('/claudine')} style={{ marginTop: width * 0.02 }}>
            <Text style={{ fontSize: width * 0.04, color: '#fff', backgroundColor: '#6c5ce7', borderRadius: 25, textAlign: 'center', paddingVertical: width * 0.03, paddingHorizontal: width * 0.06 }}>
              More About Claudine
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: width * 0.05 }}>
        <View style={{ alignItems: 'center' }}>
          <Image 
            source={require('../../assets/images/edrian.png')} 
            style={{ width: width * 0.4, height: width * 0.4, borderRadius: 20, borderWidth: 2, borderColor: '#b33771' }}
          />
          <Pressable onPress={() => router.push('/edrian')} style={{ marginTop: width * 0.025 }}>
            <Text style={{ fontSize: width * 0.04, color: '#fff', backgroundColor: '#e01a13', borderRadius: 25, textAlign: 'center', paddingVertical: width * 0.03, paddingHorizontal: width * 0.06 }}>
              More About Edrian
            </Text>
          </Pressable>
        </View>

        <View style={{ alignItems: 'center' }}>
          <Image 
            source={require('../../assets/images/joanna.png')} 
            style={{ width: width * 0.4, height: width * 0.4, borderRadius: 20, borderWidth: 2, borderColor: '#b33771' }}
          />
          <Pressable onPress={() => router.push('/joanna')} style={{ marginTop: width * 0.025 }}>
            <Text style={{ fontSize: width * 0.04, color: '#fff', backgroundColor: '#14c9c0', borderRadius: 25, textAlign: 'center', paddingVertical: width * 0.03, paddingHorizontal: width * 0.06 }}>
              More About Joanna
            </Text>
          </Pressable>
        </View>
      </View>

    </View>
  );
}