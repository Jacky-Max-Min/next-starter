"use client";

import {
  cloneElement,
  isValidElement,
  type MouseEventHandler,
  type ReactElement,
  type ReactNode
} from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

type GuardedChildProps = {
  className?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLElement>;
  children?: ReactNode;
};

type AuthGuardProps = {
  children: ReactElement<GuardedChildProps>;
  buttonClassName?: string;
};

export function AuthGuard({ children, buttonClassName }: AuthGuardProps) {
  const { authenticated, ready } = useAuth();

  if (!ready) {
    return (
      <Button className={cn("w-full", buttonClassName)} disabled type="button">
        Checking session
      </Button>
    );
  }

  if (!authenticated) {
    return (
      <Button className={cn("w-full", buttonClassName)} disabled type="button">
        Sign in required
      </Button>
    );
  }

  if (!isValidElement<GuardedChildProps>(children)) {
    return children;
  }

  return cloneElement(children, {
    className: cn(buttonClassName, children.props.className)
  });
}
