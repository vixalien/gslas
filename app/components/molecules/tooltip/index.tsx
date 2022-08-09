import React, { useState } from "react";
import { usePopper } from "react-popper";
import { Placement } from "@popperjs/core";
import Container from "../../atoms/container";
import { Type } from "../../atoms/variables";
import cn from "classnames";

export interface TooltipProps {
  text: any;
  children: any;
  type?: Type | "default";
  position?: Placement;
}

const Tooltip = (
  { text, children, position, type = "default" }: TooltipProps,
) => {
  const [visible, setVisible] = useState(false);
  const [referenceElement, setReferenceElement] = useState<HTMLElement | null>(
    null,
  );
  const [popperElement, setPopperElement] = useState<HTMLElement | null>(null);
  const [arrowElement, setArrowElement] = useState<HTMLElement | null>(null);
  const { styles, attributes, update } = usePopper(
    referenceElement,
    popperElement,
    {
      placement: position,
      modifiers: [
        {
          name: "arrow",
          options: { element: arrowElement },
        },
        {
          name: "offset",
          options: {
            offset: [0, 10],
          },
        },
      ],
    },
  );

  function show() {
    setVisible(true);
    update?.();
  }

  function hide() {
    setVisible(false);
  }

  return (
    <>
      <span
        ref={setReferenceElement}
        onMouseEnter={show}
        onFocus={show}
        onMouseLeave={hide}
        onBlur={hide}
      >
        {children}
      </span>

      <div
        ref={setPopperElement}
        className={cn(
          "tooltip",
          type === "default" ? undefined : type,
        )}
        style={styles.popper}
        data-show={visible ? "show" : undefined}
        {...attributes.popper}
      >
        {text}
        <div
          className="arrow"
          ref={setArrowElement}
          style={styles.arrow}
          data-popper-arrow
        />
      </div>
    </>
  );
};

export default Tooltip;
