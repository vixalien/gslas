import cn from "classnames";
import type {
  ClassAttributes,
  InputHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import { useEffect, useRef, useState } from "react";
import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Error from "../error";

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  valid?: boolean;
  error?: boolean | string;
  clearable?: boolean;
  prefix?: any;
  suffix?: any;
  label?: string;
  ref?: ClassAttributes<HTMLInputElement>["ref"];
  disabled?: boolean;
  size?: "small" | "large" | "medium";
  width?: number | string;
  blend?: boolean;
  datalist?: string[];
  info?: string | JSX.Element;
}

const Input = (
  {
    name,
    placeholder,
    valid,
    error,
    clearable,
    onChange,
    prefix,
    suffix,
    ref,
    label,
    disabled,
    size,
    width,
    blend,
    datalist,
    info,
    ...props
  }: InputProps,
) => {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [value, setValue] = useState("");
  const [clearVisible, setClearVisible] = useState(false);

  useEffect(() => {
    if (!value) setClearVisible(false);
    else setClearVisible(true);
  }, [value]);

  if (props.type === "hidden") return <input name={name} {...props} />;

  return (
    <label className="input-area" style={{ width }}>
      {datalist
        ? (
          <datalist id={name}>
            {datalist.map((value) => <option key={value} value={value} />)}
          </datalist>
        )
        : null}

      {label
        ? (
          <>
            <span className="text pre-title">
              {label}
            </span>
            <Spacer y={.25} />
          </>
        )
        : null}

      <div
        className={cn("input", {
          valid,
          error,
          disabled,
          blend,
        }, size === "medium" ? undefined : size)}
      >
        {prefix
          ? (
            <div className="prefix">
              {prefix}
            </div>
          )
          : null}

        <input
          name={name}
          list={datalist ? name : undefined}
          ref={(e) => {
            inputRef.current = e;
            if (typeof ref === "function") ref(e);
          }}
          placeholder={placeholder}
          onChange={(e) => {
            setValue(e.currentTarget.value);
            onChange?.(e);
          }}
          disabled={disabled}
          {...props}
        />

        {(error || valid || clearable || suffix)
          ? (
            <div className="suffix">
              {error ? <Icons.Warn /> : null}
              {valid ? <Icons.Pass /> : null}
              {clearable
                ? (
                  <Icons.Fail
                    className="clear-button"
                    hidden={!clearVisible}
                    onClick={(e) => {
                      const input = inputRef.current;
                      if (!input) return;
                      setClearVisible(false);
                      input.value = "";
                      input.focus();
                      onChange?.(
                        { ...e, target: { ...e.target, value: "" } } as any,
                      );
                    }}
                  />
                )
                : null}
              {suffix ? suffix : null}
            </div>
          )
          : null}
      </div>

      {info
        ? (
          <>
            <Spacer y={.25} />
            <span>{info}</span>
          </>
        )
        : null}

      {typeof error === "string"
        ? (
          <>
            <Spacer y={.25} />
            <Error>{error}</Error>
          </>
        )
        : null}
    </label>
  );
};

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  valid?: boolean;
  error?: boolean | string;
  clearable?: boolean;
  prefix?: any;
  suffix?: any;
  label?: string;
  ref?: ClassAttributes<HTMLTextAreaElement>["ref"];
  disabled?: boolean;
  size?: "small" | "large" | "medium";
  width?: number | string;
  blend?: boolean;
}

export const Textarea = (
  {
    name,
    placeholder,
    valid,
    error,
    clearable,
    onChange,
    prefix,
    suffix,
    ref,
    label,
    disabled,
    size,
    width,
    blend,
    ...props
  }: TextareaProps,
) => {
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const [value, setValue] = useState("");
  const [clearVisible, setClearVisible] = useState(false);

  useEffect(() => {
    if (!value) setClearVisible(false);
    else setClearVisible(true);
  }, [value]);

  return (
    <label className="input-area" style={{ width }}>
      {label
        ? (
          <>
            <span className="text pre-title">
              {label}
            </span>
            <Spacer y={.25} />
          </>
        )
        : null}

      <div
        className={cn("input", "input-textarea", {
          valid,
          error,
          disabled,
          blend,
        }, size === "medium" ? undefined : size)}
      >
        {prefix
          ? (
            <div className="prefix">
              {prefix}
            </div>
          )
          : null}

        <textarea
          name={name}
          ref={(e) => {
            inputRef.current = e;
            if (typeof ref === "function") ref(e);
          }}
          placeholder={placeholder}
          onChange={(e) => {
            setValue(e.currentTarget.value);
            onChange?.(e);
          }}
          disabled={disabled}
          {...props}
        />

        {(error || valid || clearable || suffix)
          ? (
            <div className="suffix">
              {error ? <Icons.Warn /> : null}
              {valid ? <Icons.Pass /> : null}
              {clearable
                ? (
                  <Icons.Fail
                    className="clear-button"
                    hidden={!clearVisible}
                    onClick={(e) => {
                      const input = inputRef.current;
                      if (!input) return;
                      setClearVisible(false);
                      input.value = "";
                      input.focus();
                      onChange?.(
                        { ...e, target: { ...e.target, value: "" } } as any,
                      );
                    }}
                  />
                )
                : null}
              {suffix ? suffix : null}
            </div>
          )
          : null}
      </div>

      {typeof error === "string"
        ? (
          <>
            <Spacer y={.25} />
            <Error>{error}</Error>
          </>
        )
        : null}
    </label>
  );
};

export type SearchInputProps = Omit<InputProps, "prefix" | "clearable">;

export const SearchInput = (props: SearchInputProps) => {
  return (
    <Input
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        e.currentTarget.value = "";
        /// @ts-expect-error istg it's an input
        e.target.value = "";
        props.onChange?.(e as any);
      }}
      prefix={<Icons.Search />}
      clearable
      {...props}
    />
  );
};

export default Input;
