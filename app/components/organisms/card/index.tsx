import type { LinkProps } from "@remix-run/react";
import cn from "classnames";
import type { CSSProperties } from "react";

import Container from "~/components/atoms/container";
import Icons from "~/components/atoms/icons";
import type { Type } from "~/components/atoms/variables";
import Button from "~/components/molecules/button";
import Grid from "~/components/molecules/grid";

export interface CardProps {
  children?: any;
  title?: any;
  description?: any;
  status?: any;
  disabled?: boolean | "content" | "footer";
  actions?: any;
  hero?: any;
  type?: Type;
  style?: CSSProperties;
  inline?: boolean;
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
    style,
    inline,
  }: CardProps,
) => {
  return (
    <div
      className={cn(
        "card",
        type,
        { inline },
      )}
      style={style}
    >
      <div
        className="content"
        aria-disabled={disabled === true || disabled === "content"
          ? true
          : undefined}
        style={{ flex: 1 }}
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
            flex={0}
            justify="space-between"
            direction={["column", "row", "row"]}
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

export interface StatusCard {
  title?: any;
  subtitle?: any;
  actions?: any;
  link?: any;
  to?: LinkProps["to"];
  content?: any;
}

interface StatusCardProps {
  cards: StatusCard[];
  gap?: string;
  keyProp?: keyof StatusCard;
}

export const StatusCards = (
  { cards, keyProp, gap = "12px" }: StatusCardProps,
) => {
  return (
    <Grid gap={gap} maxWidth="100%" cardSize="300px">
      {cards.map((card, index) => {
        return (
          <Card
            key={keyProp ? card[keyProp] : card.title || index}
            inline
            hero={card.title}
            status={card.subtitle}
            style={{ flex: 1 }}
            actions={card.link
              ? (
                <Button size="small" to={card.to} variant="inline">
                  {card.link} <Icons.RightArrow />
                </Button>
              )
              : card.actions
              ? card.actions
              : null}
          >
            {card.content}
          </Card>
        );
      })}
    </Grid>
  );
};
