import React from 'react';
import MapView, { Marker } from 'react-native-maps';
import { View, StyleSheet } from 'react-native';
import tw from 'twrnc';

interface MapProps {
  latitude: number;
  longitude: number;
  title: string;
  description: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, title, description }) => {
  return (
    <View style={styles.container}>      
      <MapView
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
      >
        <Marker
          coordinate={{ latitude, longitude }}
          title={title}
          description={description}
        />
      </MapView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: tw`h-64 w-full`,
  map: tw`h-full w-full`
});

export default Map;
