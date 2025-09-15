import type { FC, ReactNode } from "react";
import './container.css'

export const Container: FC<{ children: ReactNode }> = ({ children }) => {
  return <div className="container">{children}</div>;
};