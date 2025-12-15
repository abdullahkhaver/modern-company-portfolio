'use client';

const VerticalConnector = ({
  height = 'h-[100px]',
  top = 'top-[90%]',
  left = 'left-1/2',
  color = 'bg-[#8315DA]',
  className = '',
}) => {
  return (
    <div
      className={`absolute ${top} ${left} -translate-x-1/2 w-1 ${height} ${color} rounded-full z-10 ${className}`}
    />
  );
};

export default VerticalConnector;
