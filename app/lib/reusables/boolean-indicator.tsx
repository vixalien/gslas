import Icons from "~/components/atoms/icons";

const BooleanIndicator = (reversed = false) => {
  return (value: string) => {
    if (!value) return;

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
              <Icons.Pass /> Yes
            </>
          )
          : (
            <>
              <Icons.Fail /> No
            </>
          )}
      </span>
    );
  };
};

export default BooleanIndicator;
