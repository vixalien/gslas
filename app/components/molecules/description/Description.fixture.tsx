import Description from ".";

export default {
  Default: (
    <Description
      title="Section Title"
      children="Data about this section."
    />
  ),
  "With Tooltip": (
    <Description
      title="Section Title"
      children="Data about this section."
      tooltip="Additional context about what this section refers to"
    />
  ),
};
