import Icons from "~/components/atoms/icons";
import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Note from "~/components/molecules/note";
import Card from "~/components/organisms/card";
import { T, useFluent } from "~/lib/l10n";
import type { Supervisor } from "../data";
import { useSupervisorColumns } from "../table";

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
              This supervisor account has been deleted. It is not visible, and
              the account owner is unable to login. It's shown for archive
              purposes only.
            </Note>
            <Spacer />
          </div>
        )
        : null}
    </>
  );
};

interface SupervisorPageProps {
  supervisor: Supervisor;
  showLinks?: boolean;
  profile?: boolean;
  leader?: boolean;
}

export const SupervisorPage = (
  { supervisor, showLinks, profile, leader = false }: SupervisorPageProps,
) => {
  const { _ } = useFluent();

  const title = profile ? _("account-details") : _("supervisor-details");

  const supervisorColumns = useSupervisorColumns({
    showLinks,
    profile: true,
  }, leader);

  const a = leader ? "leader" : "supervisor";

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>{title}</h1>
      <Spacer />
      <Warnings
        terminated={supervisor.terminated}
      />
      <Card
        actions={
          <Stack row gap={12}>
            <T id="edit">
              <Button
                to={profile
                  ? `/supervisor/account/edit`
                  : `/${a}/supervisors/${supervisor.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Button>
            </T>
            {profile
              ? (
                <T id="logout">
                  <Button
                    to={`/supervisor/account/logout`}
                    color="error"
                    variant="inline"
                  >
                    Log Out
                  </Button>
                </T>
              )
              : (
                <Button
                  to={`/${a}/supervisors/${supervisor.id}/delete${
                    supervisor.terminated ? "?reactivate" : ""
                  }`}
                  prefix={supervisor.terminated
                    ? <Icons.Replay />
                    : <Icons.Delete />}
                  color="error"
                  variant="inline"
                >
                  {supervisor.terminated ? _("reactivate") : _("delete")}
                </Button>
              )}
          </Stack>
        }
      >
        <Keyset
          columns={supervisorColumns}
          row={supervisor}
        />
      </Card>
      <Spacer />
    </div>
  );
};
