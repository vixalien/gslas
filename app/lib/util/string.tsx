import { T } from "../l10n";

const BlankComponent = () => {
  return <T id="blank">Blank</T>;
};

export const OrBlankComponent =
  (blank_component = <BlankComponent />) => (data: any) => {
    return data || blank_component;
  };

export const OrBlank = (blank_message = "(Blank)") => (data: any) => {
  return data || blank_message;
};
