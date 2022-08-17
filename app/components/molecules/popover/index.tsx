import type { HTMLAttributes } from "react";
import { useEffect, useRef, useState } from "react";
import type { Placement } from "@floating-ui/react-dom-interactions";
import {
  arrow,
  autoUpdate,
  flip,
  offset,
  shift,
  size,
  useClick,
  useDismiss,
  useFloating,
  useInteractions,
  useRole,
} from "@floating-ui/react-dom-interactions";
import cn from "classnames";

import type { Type } from "../../atoms/variables";
import type { ArrowProps } from "~/components/organisms/menu";

export interface PopoverProps extends HTMLAttributes<HTMLDivElement> {
  trigger: any;
  children: any;
  type?: Type;
  position?: Placement;
  onOpen?: (arrowProps: ArrowProps) => void;
  onClose?: (arrowProps: ArrowProps) => void;
  disabled?: boolean;
  floatingPointerDown?: boolean;
}

const Popover = (
  {
    trigger,
    children,
    position,
    type = "surface",
    onOpen,
    onClose,
    disabled,
    floatingPointerDown,
    ...props
  }: PopoverProps,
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
    placement,
    middlewareData,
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

  const { getReferenceProps, getFloatingProps } = useInteractions([
    useRole(context),
    useClick(context),
    useDismiss(context),
  ]);

  useEffect(() => {
    const { arrow: arrowData } = middlewareData;
    const props: ArrowProps = {
      x: arrowData?.x,
      y: arrowData?.y,
      placement,
    };
    !visible ? onOpen?.(props) : onClose?.(props);
  }, [middlewareData, onClose, onOpen, placement, visible]);

  return (
    <div>
      <div
        ref={reference}
        aria-disabled={disabled}
        {...(disabled ? {} : getReferenceProps())}
        {...props}
      >
        {trigger}
      </div>

      <div
        ref={floating}
        onClick={() => {
          if (floatingPointerDown) setVisible(false);
          return true;
        }}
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
        {...(disabled ? {} : getFloatingProps())}
      >
        {children}
      </div>
    </div>
  );
};

export default Popover;
