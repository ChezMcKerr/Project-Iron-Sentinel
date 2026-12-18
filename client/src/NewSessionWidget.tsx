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
Session Structure Selection (How many intervals of what length study time vs break minutes Pomodoro)


Outputs:
Calculated and adjusted then stored full study session structure. The final adjusted study session layout to optimize the input preferences to help you study better.
Calls Session Overview Sticky-Note Widget GUI Function,


*/ 

function HeadingBox({}) {
  return (
    <div>
      <h3 className=""><b>Session Manager</b></h3>
    </div>
  );
}

export default function NewSessionWidget({}) {
  return (
    <div className = "grid">

      <HeadingBox className=""></HeadingBox>

      <div className="grid-cols-{0} grid-rows-{0}">

      </div>
      <div className="grid-cols-{0} grid-rows-{0}">

      </div>
      <div className="grid-cols-{0} grid-rows-{0}">

      </div>
      <div className="grid-cols-{0} grid-rows-{0}">

      </div>
    </div>
  );
}
