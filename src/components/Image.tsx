import React from 'react';
import { View, Image as RNImage, ActivityIndicator } from 'react-native';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';
import { AccessibilityProps } from 'react-native';
import tw from 'twrnc';

interface ImageProps extends AccessibilityProps {
  src: string;
  alt: string;
}

const Image: React.FC<ImageProps> = ({ src, alt, ...props }) => {
  const [loading, setLoading] = useState(true);
  const { width } = useWindowDimensions();

  return (
    <View style={tw`flex items-center justify-center`}>      
      {loading && <ActivityIndicator size="large" color="#00ff00" />}
      <RNImage
        source={{ uri: src }}
        onLoadEnd={() => setLoading(false)}
        accessibilityLabel={alt}
        style={{ width: width - 40, height: (width - 40) * 0.75 }}
        resizeMode="contain"
        {...props}
      />
    </View>
  );
};

export default Image;
