import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import tw from 'twrnc';

interface TimePickerProps {
  initialTime?: Date;
  onTimeChange: (newTime: Date) => void;
}

const TimePicker: React.FC<TimePickerProps> = ({ initialTime = new Date(), onTimeChange }) => {
  const [time, setTime] = useState<Date>(initialTime);
  const [show, setShow] = useState<boolean>(false);

  const onChange = (event: any, selectedTime?: Date) => {
    const currentTime = selectedTime || time;
    setShow(false);
    setTime(currentTime);
    onTimeChange(currentTime);
  };

  return (
    <View style={tw`flex items-center justify-center`}>      
      <TouchableOpacity onPress={() => setShow(true)}>
        <Text style={tw`text-lg font-bold`}>{time.toLocaleTimeString()}</Text>
      </TouchableOpacity>
      {show && (
        <DateTimePicker
          value={time}
          mode="time"
          display="default"
          onChange={onChange}
        />
      )}
    </View>
  );
};

export default TimePicker;
