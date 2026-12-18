/*Skeleton code for all base react component code*/
//Imports:
    import { useState } from 'react';
    import App from './App';
 
//Props interface
export interface BaseProps {
    className?: string;
}

export default function Template(props : BaseProps) {
  return (
    <div className={props.className}>
      
    </div>
  );
}