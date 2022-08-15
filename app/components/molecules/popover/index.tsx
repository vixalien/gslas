import { useEffect, useRef, useState } from "react";
import {
  arrow,
  autoUpdate,
  flip,
  offset,
  Placement,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react-dom-interactions";

import { Type } from "../../atoms/variables";
import cn from "classnames";

export interface PopoverProps {
  trigger: any;
  children: any;
  type?: Type;
  position?: Placement;
  onOpen?: () => void;
  onClose?: () => void;
  disabled?: boolean;
}

const Popover = (
  { trigger, children, position, type = "surface", onOpen, onClose, disabled }:
    PopoverProps,
) => {
  const [visible, setVisible] = useState(false);
  const arrowRef = useRef<HTMLDivElement | null>(null);

  const {
    x,
    y,
    reference,
    floating,
    strategy,
    context,
  } = useFloating({
    placement: position,
    strategy: "fixed",
    open: visible,
    onOpenChange: setVisible,
    whileElementsMounted: autoUpdate,
    middleware: [
      flip(),
      shift({
        padding: 10,
      }),
      offset(10),
      size({
        apply({ availableWidth, availableHeight, elements }) {
          Object.assign((elements.floating.children[0] as HTMLElement).style, {
            maxWidth: `${availableWidth - 10}px`,
            maxHeight: `${availableHeight - 10}px`,
          });
        },
      }),
      arrow({
        element: arrowRef,
      }),
    ],
  });

  const { getReferenceProps, getFloatingProps } = useInteractions(
    disabled ? [] : [
      useRole(context),
      useClick(context),
      useDismiss(context),
    ],
  );

  useEffect(() => {
    !visible ? onOpen?.() : onClose?.();
  }, [visible]);

  return (
    <div>
      <div
        ref={reference}
        aria-disabled={disabled}
        {...getReferenceProps()}
      >
        {trigger}
      </div>

      <div
        ref={floating}
        className={cn(
          "popover",
          type,
        )}
        style={{
          position: strategy,
          top: y ?? 0,
          left: x ?? 0,
        }}
        data-show={visible ? "show" : undefined}
        {...getFloatingProps()}
      >
        {children}
      </div>
    </div>
  );
};

export default Popover;
