import { useRef, useState } from "react";
import type { Placement } from "@floating-ui/react-dom-interactions";
import {
  arrow,
  autoUpdate,
  flip,
  offset,
  shift,
  size,
  useClick,
  useFloating,
  useFocus,
  useHover,
  useInteractions,
  useRole,
} from "@floating-ui/react-dom-interactions";

import type { Type } from "../../atoms/variables";
import cn from "classnames";

export interface TooltipProps {
  text?: any;
  children: any;
  type?: Type;
  position?: Placement;
  disableDelay?: boolean;
}

const Tooltip = (props: TooltipProps) => {
  if (!props.text) return props.children;

  return <PresentTooltip {...props} />;
};

const PresentTooltip = (
  { text, children, position, type = "surface", disableDelay = false }:
    TooltipProps,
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
    middlewareData,
    placement,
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
    useHover(context, {
      delay: disableDelay ? 0 : 300,
    }),
    useFocus(context),
    useRole(context),
    useClick(context),
  ]);

  const staticSide = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right",
  }[placement.split("-")[0]] as "bottom" | "right" | "top" | "left";

  return (
    <>
      <span
        ref={reference}
        {...getReferenceProps()}
      >
        {children}
      </span>

      <div
        ref={floating}
        className={cn(
          "tooltip",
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
        {text}

        <div
          ref={arrowRef}
          style={{
            display: (middlewareData.arrow?.x || middlewareData.arrow?.y)
              ? "block"
              : "none",
            top: middlewareData.arrow?.y ?? "",
            left: middlewareData.arrow?.x ?? "",
            bottom: "",
            right: "",
            [staticSide]: -4,
          }}
          className="arrow"
        />
      </div>
    </>
  );
};

export default Tooltip;
