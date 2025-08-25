import React from 'react';
import { Video } from 'expo-av';
import { View, ActivityIndicator } from 'react-native';
import tw from 'twrnc';

interface VideoProps {
  source: string;
  shouldPlay: boolean;
  accessibilityLabel: string;
}

const VideoPlayer: React.FC<VideoProps> = ({ source, shouldPlay, accessibilityLabel }) => {
  const [loading, setLoading] = React.useState(true);

  return (
    <View style={tw`flex items-center justify-center w-full h-64`}>      
      {loading && <ActivityIndicator size="large" color="#00ff00" />}
      <Video
        source={{ uri: source }}
        style={tw`w-full h-full`}
        shouldPlay={shouldPlay}
        onLoad={() => setLoading(false)}
        accessibilityLabel={accessibilityLabel}
        useNativeControls
        resizeMode="contain"
      />
    </View>
  );
};

export default VideoPlayer;
