import React from 'react';
import DateRangePickerComponent from './DateRangePickerComponent';
import DriverDetails from './DriverDetails';
import moment from 'moment';

const DateRange = () => {
  const customRanges = {
    'Last 90 Days': [moment().subtract(89, 'days'), moment()],
    'Last Year': [moment().subtract(1, 'year').startOf('year'), moment().subtract(1, 'year').endOf('year')]
  };

  return (
    <div>
      <h1>Date Range Picker</h1>
      <DriverDetails customRanges={customRanges} />
    </div>
  );
};



export default DateRange;
