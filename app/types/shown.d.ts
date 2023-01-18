declare module "shown" {
  type NestedArrayOfNumbers = number[] | NestedArrayOfNumbers[];
  type NestedArrayOfStrings = string[] | NestedArrayOfStrings[];

  /**
   * Data and display options for the chart.
   */
  interface PieOptions {
    /**
     * The data for this chart. Values can sum to any number, and percentages
     * will be calculated as needed.
     */
    data: number[];
    /**
     * 	The title for this chart, set to the `<title>` element for better
     * accessibility.
     */
    title?: string;
    /**
     * The description for this chart, set to the `<desc>` element for better
     * accessibility.
     */
    description?: string;
    /**
     * Whether to sort the values.
     * The default value is `true`.
     */
    sorted?: boolean;
    /**
     * Controls for transforming data. See `MapOptions` for more details.
     */
    map?: MapOptions;
    /**
     * The initial rotation of the chart. Angle values should fall between zero
     * and one.
     * The default value is 0.
     */
    startAngle?: number;
    /**
     * The final rotation of the chart. Angle values should fall between zero
     * and one.
     * The default value is 1.
     */
    endAngle?: number;
  }

  /**
   * Generate a pie chart.
   */
  export const pie: (options: PieOptions) => string;

  /**
   * Data and display options for the chart.
   */
  interface BarOptions {
    /**
     * The data for this chart. Data can be passed either as a flat array of
     * numbers, or a array of arrays for a stacked bar chart.
     */
    data: NestedArrayOfNumbers;
    /**
     * The title for this chart, set to the `<title>` element for better
     * accessibility.
     */
    title?: string;
    /**
     * The description for this chart, set to the `<desc>` element for better
     * accessibility.
     */
    description?: string;
    /**
     * Controls for transforming data. See `MapOptions` for more details.
     */
    map?: MapOptions;
    /**
     * Whether to stack nested values or render them side-by-side. If values are
     * nested three-levels deep, items will always be stacked.
     * The default value is false.
     */
    stack?: boolean;
    /**
     * Overrides for the x-axis. See `AxisOptions` for more details.
     */
    xAxis?: AxisOptions;
    /**
     * Overrides for the y-axis. See `AxisOptions` for more details.
     */
    yAxis?: AxisOptions;
  }

  /**
   * Generate a bar chart.
   */
  export const bar: (options: BarOptions) => string;

  /**
   * Data and display options for the chart.
   */

  interface LineOptions {
    /**
     * The data for this chart. Data can be passed either as a flat array for a
     * single line, or nested arrays for multiple lines.
     */
    data: NestedArrayOfNumbers;
    /**
     * The title for this chart, set to the `<title>` element for better
     * accessibility.
     */
    title?: string;
    /**
     * The description for this chart, set to the `<desc>` element for better
     * accessibility.
     */
    description?: string;
    /**
     * Controls for transforming data. See `MapOptions` for more details.
     */
    map?: MapOptions;
    /**
     * Points in the line with non-numeric values are rendered as broken lines
     * where data is unavailable. Set to false to ignore missing values instead.
     * The default value is true.
     */
    showGaps?: boolean;
    /**
     * Overrides for the x-axis. See `AxisOptions` for more details.
     */
    xAxis?: AxisOptions;
    /**
     * Overrides for the y-axis. See `AxisOptions` for more details.
     */
    yAxis?: AxisOptions;
  }

  /**
   * Generate a line chart.
   */
  export const line: (options: LineOptions) => string;

  type NestedArrayOfTwoNumbers = [number, number] | NestedArrayOfTwoNumbers[];

  interface ScatterOptions {
    /**
     * The data for this chart. Data can be passed either as an array of [x, y]
     * points, or nested arrays for multiple series.
     */
    data: NestedArrayOfTwoNumbers;
    /**
     * The title for this chart, set to the `<title>` element for better
     * accessibility.
     */
    title?: string;
    /**
     * The description for this chart, set to the `<desc>` element for better
     * accessibility.
     */
    description?: string;
    /**
     * Controls for transforming data. See `MapOptions` for more details.
     */
    map?: MapOptions;
    /**
     * Overrides for the x-axis. See `AxisOptions` for more details.
     */
    xAxis?: AxisOptions;
    /**
     * Overrides for the y-axis. See `AxisOptions` for more details.
     */
    yAxis?: AxisOptions;
  }

  /**
   * Generate a scatter cart.
   */
  export const scatter: (options: ScatterOptions) => string;

  type MapValue =
    | NestedArrayOfNumbers
    | ((data: number, index: number) => number);

  type Shape = "circle" | "square" | "triangle";
  type NestedArrayOfShapes = Shape | NestedArrayOfShapes[];
  type NestedArrayOfBooleans = boolean | NestedArrayOfBooleans[];

  type Curve =
    | "linear"
    | "stepX"
    | "stepY"
    | "stepXMid"
    | "stepYMid"
    | "monotone"
    | "bump";
  type NestedArrayOfCurves = Curve | NestedArrayOfCurves[];

  /**
   * To render a chart, the data you supply is mapped to various properties.
   * `MapOptions` provides a flexible way to define how these properties, like
   * `value`, `label` and `color`, will be selected.
   *
   * Each option can be declared as a function. The function is passed the
   * original datum and indices that correspond to how deeply the datum is
   * nested.
   *
   * However, it's often useful to use a shorthand syntax instead. If the
   * property is an array, the array item at the index corresponding to the
   * value's index is used. If the property is a string or number, that value is
   * used for all items in the data.
   *
   * For example, both of these declarations will return `"black"` for the first
   * item in the data and `"white"` for the second option.
   *
   * @example
   * ```js
   * {
   *   color: function(d, i) { return ["black", "white"][i] },
   *   color: ["black", "white"]
   * }
   * ```
   */
  interface MapOptions {
    /**
     * Parse the raw value from the supplied data. This function is useful if
     * your data structure wraps each value in an object. The default function
     * returns the value unchanged.
     */
    value?: MapValue;
    /**
     * Parse the x-axis value from the data. This function is useful if your
     * data structure wraps each value in an object. The default function
     * returns the index of the item, scaled between the `min` and `max` value
     * on the x-axis. **Line and Scatter Chart only**
     */
    x?: MapValue;
    /**
     * Parse the y-axis value from the data. This function is useful if your
     * data structure wraps each value in an object. The default function
     * returns the value of the item. **Line and Scatter Chart only**
     */
    y?: MapValue;
    /**
     * Parse the radial size from the data. This function is useful if you want
     * to visualise another dimension in the data. If the radius is not greater
     * than zero, the item isn't be rendered. The default function returns a
     * radial size of 1. **Scatter Chart only**
     */
    r?: MapValue;
    /**
     * Convert the data into a formatted string. The default function returns
     * the value fixed to the same number of decimals as the most precise value
     * in the dataset. Return `false` to prevent this label from being rendered.
     */
    label?:
      | NestedArrayOfStrings
      | ((data: number, index: number) => string | false);
    /**
     * Add an additional label summing the total values into a formatted string.
     * If true, the default function returns the value fixed to the same number
     * of decimals as the most precise value in the dataset. Return `false` to
     * prevent the tally from being rendered. When only a single series is
     * present, the bar chart defaults to using a tally rather than a label.
     * **Bar Chart only**
     */
    tally?:
      | NestedArrayOfStrings
      | ((data: number, index: number) => string | false);
    /**
     * Select a color for the supplied data. The default function returns evenly
     * distributed colors from the default palette. Return an array of two
     * colors to change the color of the label.
     */
    color?:
      | NestedArrayOfStrings
      | ((data: number, index: number) => string | [string, string]);
    /**
     * Select a shape for the supplied data. Supported shapes include
     * `circle | square | triangle`.
     */
    shape?:
      | NestedArrayOfShapes
      | ((data: number, index: number) => Shape);
    /**
     * Select a curve for the current line. Lines can include multiple curve
     * types. Supported curves include `linear | stepX | stepY | stepXMid |
     * stepYMid | monotone | bump`.
     */
    curve?:
      | NestedArrayOfCurves
      | ((data: number, index: number) => Curve);
    /**
     * Select the legend key for the supplied data. A legend is only rendered
     * when there is more than one unique key.
     */
    key?:
      | NestedArrayOfStrings
      | ((data: number, index: number) => string);
    /**
     * Select the series key for the supplied data. **Bar Chart only**
     */
    series?:
      | NestedArrayOfStrings
      | ((data: number, index: number) => string);
  }

  /**
   * For charts that feature an x- or y-axis, `shown` will automatically try to
   * guess the best way to display the axis based on the chart data. When you
   * need to, use axis options to override the way an axis is displayed. Any
   * settings you provide will always override the defaults.
   */
  interface AxisOptions {
    /**
     * The minimum value for this axis. The default value is derived from
     * `data`.
     */
    min?: number;
    /**
     * The maximum value for this axis. The default value is derived from
     * `data`.
     */
    max?: number;
    /**
     * The number of divisions to use for this axis. The default value is a
     * derived number between 2 and 13 that best splits the difference between
     * `min` and `max` .
     */
    ticks?: number;
    /**
     * A function to map an axis value to a label. The function is passed the
     * current value and index as arguments. When supplying an array, the item
     * at the corresponding index will be selected
     */
    label?:
      | NestedArrayOfStrings
      | ((data: number, index: number) => string);
    /**
     * A function to toggle an axis line. The function is passed the current
     * value and index as arguments. When supplying an array, the item at the
     * corresponding index will be selected
     */
    line?:
      | NestedArrayOfBooleans
      | ((data: number, index: number) => boolean);
    /**
     * The amount to inset the first and last tick from the sides of the axis.
     * The value is relative to the width of the chart and should fall between
     * 0 and 1.
     */
    inset?: number;
    /**
     * Whether to render lines at the extreme ends of the axis. This value is
     * only used with a non-zero inset.
     */
    spine?: boolean;
  }
}
