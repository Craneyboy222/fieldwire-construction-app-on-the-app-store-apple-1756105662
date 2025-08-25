import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import tw from 'twrnc';

interface DatePickerProps {
  initialDate?: Date;
  onDateChange: (newDate: Date) => void;
}

const DatePicker: React.FC<DatePickerProps> = ({ initialDate = new Date(), onDateChange }) => {
  const [date, setDate] = useState<Date>(initialDate);
  const [show, setShow] = useState<boolean>(false);

  const onChange = (event: any, selectedDate?: Date) => {
    const currentDate = selectedDate || date;
    setShow(false);
    setDate(currentDate);
    onDateChange(currentDate);
  };

  return (
    <View style={tw`flex items-center justify-center`}>      
      <TouchableOpacity onPress={() => setShow(true)}>
        <Text style={tw`text-lg font-bold`}>{date.toDateString()}</Text>
      </TouchableOpacity>
      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
        />
      )}
    </View>
  );
};

export default DatePicker;
