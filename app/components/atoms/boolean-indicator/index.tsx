import Icons from "~/components/atoms/icons";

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

export default BooleanIndicator;
