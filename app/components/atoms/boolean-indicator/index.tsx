import Icons from "~/components/atoms/icons";
import { useFluent } from "~/lib/l10n";

const BooleanIndicator = (reversed = false, text = true) => {
  return (value: string) => {
    let adjustedValue = reversed ? !value : !!value;

    return (
      <span
        style={{
          color: adjustedValue
            ? "var(--success-color-dark)"
            : "var(--warning-color-dark)",
        }}
      >
        {value
          ? (
            <>
              <Icons.Pass /> {text ? "Yes" : null}
            </>
          )
          : (
            <>
              <Icons.Fail /> {text ? "No" : null}
            </>
          )}
      </span>
    );
  };
};

export interface BooleanIndicatorComponentProps {
  reversed?: boolean;
  text?: boolean;
  value: string;
}

export const BooleanIndicatorComponent = (
  { reversed = false, text = true, value }: BooleanIndicatorComponentProps,
) => {
  const { _ } = useFluent();
  let adjustedValue = reversed ? !value : !!value;

  return (
    <span
      style={{
        color: adjustedValue
          ? "var(--success-color-dark)"
          : "var(--warning-color-dark)",
      }}
    >
      {value
        ? (
          <>
            <Icons.Pass /> {text ? _("yes") : null}
          </>
        )
        : (
          <>
            <Icons.Fail /> {text ? _("no") : null}
          </>
        )}
    </span>
  );
};

export default BooleanIndicator;
