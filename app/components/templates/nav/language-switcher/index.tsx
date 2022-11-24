import { l10nHelper } from "~/lib/l10n";
import Select from "~/components/molecules/select";
import Stack from "~/components/atoms/stack";

export const LanguageSwitcher = () => {
  return (
    <Stack flex={1} align="end" row className="language-switcher">
      <Select
        onChange={(e) => l10nHelper.changeLocales([e.currentTarget.value])}
        defaultValue={l10nHelper.currentLocales[0]}
        options={Object.entries(l10nHelper.AVAILABLE_LOCALES).map((
          [code, name],
        ) => ({
          value: code,
          text: name,
        }))}
      >
      </Select>
    </Stack>
  );
};

export default LanguageSwitcher;
