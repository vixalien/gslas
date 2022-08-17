import cn from "classnames";
import ImportedIcons from "microns/icons.json";
import type { HTMLAttributes } from "react";

export type IconMeta = {
  name: string;
  class: string;
  code: string;
  match: string;
};

export type IconMetas = IconMeta[];

export type IconType =
  | "LeftArrow"
  | "RightArrow"
  | "UpArrow"
  | "DownArrow"
  | "Left"
  | "Right"
  | "Up"
  | "Down"
  | "Upload"
  | "Download"
  | "Undo"
  | "Redo"
  | "Replay"
  | "Plus"
  | "Minus"
  | "Caret"
  | "UpCaret"
  | "DownCaret"
  | "LeftInline"
  | "RightInline"
  | "UpInline"
  | "DownInline"
  | "PlusInline"
  | "MinusInline"
  | "TickInline"
  | "CrossInline"
  | "BulletInline"
  | "AsteriskInline"
  | "Play"
  | "Pause"
  | "Subtitles"
  | "LowVolume"
  | "MidVolume"
  | "HighVolume"
  | "MuteVolume"
  | "Captions"
  | "HighDefinition"
  | "AudioDescription"
  | "LineChart"
  | "BarChart"
  | "ScatterPlot"
  | "PieChart"
  | "Calendar"
  | "Clock"
  | "Star"
  | "Heart"
  | "Flag"
  | "Bookmark"
  | "Chat"
  | "Edit"
  | "Delete"
  | "Show"
  | "Hide"
  | "Lock"
  | "Cog"
  | "Link"
  | "User"
  | "Group"
  | "File"
  | "Image"
  | "Video"
  | "Audio"
  | "Print"
  | "Menu"
  | "Bars"
  | "Cancel"
  | "Options(Horizontal)"
  | "Options(Vertical)"
  | "Search"
  | "ZoomIn"
  | "ZoomOut"
  | "Contract"
  | "Expand"
  | "Grid"
  | "Matrix"
  | "Chapters"
  | "RSS"
  | "Share"
  | "Mail"
  | "Code"
  | "Box"
  | "SolidBox"
  | "BoxPlus"
  | "BoxMinus"
  | "BoxTick"
  | "BoxCross"
  | "RadioOff"
  | "RadioOn"
  | "RadioFilled"
  | "Info"
  | "Warn"
  | "Pass"
  | "Fail"
  | "Text"
  | "Bold"
  | "Italic"
  | "Underline"
  | "Strikeout"
  | "TextSize"
  | "ClearStyles"
  | "AlignLeft"
  | "AlignCenter"
  | "AlignRight"
  | "Indent"
  | "Outdent"
  | "Cloud"
  | "Web"
  | "Wifi";

export interface IconProps extends HTMLAttributes<HTMLSpanElement> {
  align?: "top" | "bottom" | "middle";
  color?: string;
  size?: string | number;
  icon: string;
}

const alignMap = new Map([
  ["top", "text-top"],
  ["bottom", "text-bottom"],
  ["middle", "middle"],
]);

export const Icon = (
  { align, size, color, className, style, icon, ...props }: IconProps,
) => {
  const meta = (ImportedIcons as IconMetas).find((i) => i.name === icon);

  if (!meta) {
    return <>Invalid Icon name</>;
  }

  return (
    <span
      className={cn(
        className,
        "icon mu",
        meta.class,
      )}
      style={{
        verticalAlign: align ? alignMap.get(align) : undefined,
        fontSize: size,
        color: color,
        ...style,
      }}
      {...props}
    />
  );
};

const Icons = Object.fromEntries(
  ImportedIcons.map((icon) => [
    icon.name.split(" ").join(""),
    (props: Omit<IconProps, "icon">) => <Icon icon={icon.name} {...props} />,
  ]),
);

export default Icons as Record<
  IconType,
  (props: Omit<IconProps, "icon">) => JSX.Element
>;
