declare module "react-burger-menu" {
  import * as React from "react";

  export type MenuProps = {
    right?: boolean;
    width?: string | number;
    isOpen?: boolean;
    onStateChange?: (state: { isOpen: boolean }) => void;
    customBurgerIcon?: React.ReactNode;
    customCrossIcon?: React.ReactNode;
    children?: React.ReactNode;
    className?: string;
  };

  export const slide: React.FC<MenuProps>;
  export const push: React.FC<MenuProps>;
  export const bubble: React.FC<MenuProps>;
  export const pushRotate: React.FC<MenuProps>;
  export const scaleDown: React.FC<MenuProps>;
  export const scaleRotate: React.FC<MenuProps>;
  export const fallDown: React.FC<MenuProps>;
  export const reveal: React.FC<MenuProps>;
}
