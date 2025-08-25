import React from 'react';
import { CalendarList, DateObject } from 'react-native-calendars';
import tw from 'twrnc';

interface CalendarProps {
  onDateSelected: (date: DateObject) => void;
}

const Calendar: React.FC<CalendarProps> = ({ onDateSelected }) => {
  return (
    <CalendarList
      style={tw`w-full`}
      onDayPress={onDateSelected}
      markedDates={{
        '2023-09-16': { selected: true, marked: true, selectedColor: 'blue' },
      }}
      theme={{
        selectedDayBackgroundColor: '#00adf5',
        todayTextColor: '#00adf5',
        arrowColor: 'orange',
      }}
      pastScrollRange={12}
      futureScrollRange={12}
      scrollEnabled={true}
      showScrollIndicator={true}
      horizontal={true}
    />
  );
};

export default Calendar;
