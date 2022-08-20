import cn from "classnames";
import Icons from "~/components/atoms/icons";
import Tooltip from "../tooltip";

export interface DescriptionProps {
  title: string;
  children: any;
  tooltip?: string;
}

const Description = ({ title, children, tooltip }: DescriptionProps) => {
  return (
    <div className={cn("description")}>
      <dl>
        <dt>
          {title} {tooltip
            ? (
              <Tooltip text={tooltip}>
                <Icons.Info />
              </Tooltip>
            )
            : null}
        </dt>
        <dd>{children}</dd>
      </dl>
    </div>
  );
};

export default Description;
