import cn from "classnames";
import Container from "~/components/atoms/container";
import type { Type } from "~/components/atoms/variables";

export interface CardProps {
  children?: any;
  title?: any;
  description?: any;
  status?: any;
  disabled?: boolean | "content" | "footer";
  actions?: any;
  hero?: any;
  type?: Type;
}

const Card = (
  {
    children,
    title,
    description,
    status,
    disabled,
    actions,
    type = "surface",
    hero,
  }: CardProps,
) => {
  return (
    <div
      className={cn(
        "card",
        type,
      )}
    >
      <div
        className="content"
        aria-disabled={disabled === true || disabled === "content"
          ? true
          : undefined}
      >
        {hero ? <h2>{hero}</h2> : null}
        {title ? <h4>{title}</h4> : null}
        {description ? <p>{description}</p> : null}
        {children}
      </div>
      {(status || actions)
        ? (
          <Container
            className="footer"
            aria-disabled={disabled === true || disabled === "footer"
              ? true
              : undefined}
            justify="space-between"
            direction={["column", "row", "row"]}
            align="center"
          >
            {status ? <div className="status">{status}</div> : null}
            {actions ? actions : null}
          </Container>
        )
        : null}
    </div>
  );
};

export default Card;
