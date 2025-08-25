import React, { useState } from 'react';
import { View, Text, Button, ActivityIndicator } from 'react-native';
import { launchImageLibraryAsync, MediaTypeOptions } from 'expo-image-picker';
import tw from 'twrnc';

interface FileUploadProps {
  onFileSelected: (fileUri: string) => void;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelected }) => {
  const [uploading, setUploading] = useState(false);

  const pickFile = async () => {
    setUploading(true);
    let result = await launchImageLibraryAsync({
      mediaTypes: MediaTypeOptions.All,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.cancelled) {
      onFileSelected(result.uri);
    }
    setUploading(false);
  };

  return (
    <View style={tw`flex items-center justify-center`}>      
      <Button title="Pick a file" onPress={pickFile} />
      {uploading && <ActivityIndicator size="large" color="#00ff00" />}
    </View>
  );
};

export default FileUpload;
