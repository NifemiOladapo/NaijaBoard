import { Show } from "@clerk/nextjs";
import { ReactNode } from "react";

export const SignedIn = ({ children }: { children: ReactNode }) => {
  return <Show when={"signed-in"}>
    {children}
  </Show>;
};


export const SignedOut = ({ children }: { children: ReactNode }) => {
  return <Show when={"signed-out"}>
    {children}
  </Show>;
};
