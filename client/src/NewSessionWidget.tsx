//Imports:
    //React hooks & types:
    import { useState } from 'react';
    //--import { ReactNode } from 'react';

    //Children components:
    //--import App from './App';

    //TypeScript types & interfaces:
    //--import thisType from './typeFile';

interface newSessWidgProps {
}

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
export interface NewSessionWidgetProps {
  className?: string;
}

export interface ChildProps {
  className?: string;
}

function HeadingBox({className}: ChildProps) {
  return (
    <div className={className}>
      <h3 className="font-bold">Session Manager</h3>
    </div>
  );
}

function IncrementSelector({className}: ChildProps) {
  return (
    <div className={className}>
    </div>
  );
}

export default function NewSessionWidget({className}: NewSessionWidgetProps ) {
  return (
    <div className = "grid grid-cols-2 gap-3 p-4">
      <HeadingBox className="col-span-2"></HeadingBox>
      <div className="p-2 bg-slate-800 rounded">...</div>
    </div>
  );
}
