




/*Skeleton code for all base react component code*/

//Imports:
    //React hooks & types:
    //--import { useState } from 'react';
    //--import { ReactNode } from 'react';

    //Children components:
    //--import App from './App';

    //TypeScript types & interfaces:
    //--import thisType from './typeFile';

export type BST<T> = null | TreeNode<T> 
export type TreeNode<T> = {
  left: BST<T>;
  val?: T;
  right: BST<T>;
};

export class BinarySearchTree {
  private TreeObj: BST<T>;

  constructor() {}

   
}



export interface BaseComponentProps {
    className?: string;
}

export interface BaseWidgetProps extends BaseComponentProps {
  title: string;
}


export default function Template({}) {
  return (
    <div></div>
  );
}