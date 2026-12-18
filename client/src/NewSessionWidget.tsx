//Imports:
    import { useState } from 'react';
    import App from './App';


/*
Inputs:
Start Session Button,
Session Structure Selection:
  How many intervals of what length,
  study time vs break minutes Pomodoro


Outputs:
Calculated and adjusted then stored full study session structure. The final adjusted study session layout to optimize the input preferences to help you study better.
Calls Session Overview Sticky-Note Widget GUI Function,


*/

//Parent Props structure to inherit
interface SuperProps {
  className?: string;
}


//HeadingBox
interface HeadingBoxProps extends SuperProps {
  title?: string;
}

function HeadingBox ({
  className = '',
  title = 'Hello World'
  }: HeadingBoxProps) {

  return (
    <div className={className}>
      <h3 className="font-bold">{title}</h3>
    </div>
  );
}


//IncrementSelector
interface IncrementSelectorProps extends SuperProps {
  className?: string;
}

function IncrementSelector({className}: IncrementSelectorProps) {
  return (
    <div className={className}>
    </div>
  );
}

//NewSessionWidget
export interface NewSessionWidgetProps {
  className?: string;
}

export default function NewSessionWidget({className}: NewSessionWidgetProps ) {
  return (
    <div className = {"grid grid-cols-2 gap-3 w-full max-w-md p-6 bg-slate-900 text-slate-100 border border-slate-800 rounded-2xl shadow-xl"}>
      <HeadingBox className = {"col-span-2"}></HeadingBox>
      <div className = {"p-2 bg-slate-800 rounded"}>...</div>
    </div>
  );
}
