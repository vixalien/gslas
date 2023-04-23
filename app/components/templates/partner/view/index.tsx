import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import { T, useFluent } from "~/lib/l10n";
import type { Partner } from "../data";
import { usePartnerColumns } from "../table";

export const Warnings = (
  { terminated }: {
    terminated: boolean;
  },
) => {
  return (
    <>
      {terminated
        ? (
          <div style={{ maxWidth: 600 }}>
            <Note type="warning" variant="contrast">
              This partner account has been deleted. It is not visible, and the
              account owner is unable to login. It's shown for archive purposes
              only.
            </Note>
            <Spacer />
          </div>
        )
        : null}
    </>
  );
};

interface PartnerPageProps {
  partner: Partner;
  showLinks?: boolean;
  profile?: boolean;
  leader?: boolean;
}

export const PartnerPage = (
  { partner, showLinks, profile, leader = false }: PartnerPageProps,
) => {
  const { _ } = useFluent();

  const title = profile ? _("account-details") : "Partner details";

  const partnerColumns = usePartnerColumns({
    showLinks,
    profile,
  });

  const a = leader ? "leader" : profile ? "partner" : "supervisor";

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>{title}</h1>
      <Spacer />
      <Warnings
        terminated={partner.terminated}
      />
      <Card
        actions={
          <Stack row gap={12}>
            <T id="edit">
              <Button
                to={profile
                  ? `/partner/account/edit`
                  : `/${a}/partners/${partner.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Button>
            </T>
            {profile
              ? (
                <T id="logout">
                  <Button
                    to={`/partner/account/logout`}
                    color="error"
                    variant="inline"
                  >
                    Log Out
                  </Button>
                </T>
              )
              : (
                <Button
                  to={`/${a}/partners/${partner.id}/delete${
                    partner.terminated ? "?reactivate" : ""
                  }`}
                  prefix={partner.terminated
                    ? <Icons.Replay />
                    : <Icons.Delete />}
                  color="error"
                  variant="inline"
                >
                  {partner.terminated ? _("reactivate") : _("delete")}
                </Button>
              )}
          </Stack>
        }
      >
        <Keyset
          columns={partnerColumns}
          row={partner}
        />
      </Card>
      <Spacer />
    </div>
  );
};
