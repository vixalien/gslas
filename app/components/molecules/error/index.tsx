import cn from "classnames";
import Icons from "~/components/atoms/icons";
import Text from "~/components/atoms/text";

export interface ErrorProps {
  children?: any;
  label?: false | string;
}

const Error = ({ children, label = "Error" }: ErrorProps) => {
  return (
    <Text
      style={{
        color: "var(--error-color)",
      }}
    >
      <Icons.Warn />{" "}
      <Text format="bold">
        {label ? `${label}${children ? ":" : ""} ` : null}
      </Text>
      {children ? children : null}
    </Text>
  );
};

export default Error;
