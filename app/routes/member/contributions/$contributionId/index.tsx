import { json, LoaderFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { prettyPrice } from "written";
import BooleanIndicator from "~/components/atoms/boolean-indicator";
import Icons from "~/components/atoms/icons";

import Spacer from "~/components/atoms/spacer";
import Stack from "~/components/atoms/stack";
import Button from "~/components/molecules/button";
import { Keyset } from "~/components/molecules/description";
import Card from "~/components/organisms/card";

import { prettyDateTime } from "~/lib/date";
import { getAuthenticatedUser, supabase, Tables } from "~/lib/supabase";
import { OrBlank } from "~/lib/util/string";

const ViewContribution = () => {
  const contribution = useLoaderData<Contribution>();

  return (
    <div style={{ maxWidth: 600 }}>
      <h1>View Contribution</h1>
      <Spacer />
      <Card
        actions={
          <fieldset disabled={contribution.confirmed === true}>
            <Stack>
              <Button
                to={`/member/contributions/${contribution.id}/edit`}
                prefix={<Icons.Edit />}
              >
                Edit
              </Button>
              <Button
                to={`/member/contributions/${contribution.id}/delete`}
                prefix={<Icons.Delete />}
                color="error"
                variant="inline"
              >
                Delete
              </Button>
            </Stack>
          </fieldset>
        }
      >
        <Keyset
          row={contribution}
          columns={[
            {
              header: "Time",
              accessor: "created_at",
              format: (date) => prettyDateTime(new Date(date)),
            },
            {
              header: "Amount",
              accessor: "amount",
              format: (amount, row) =>
                prettyPrice(amount, row.currency.toUpperCase()),
              numeral: true,
            },
            {
              header: "Details",
              accessor: "reason",
              format: OrBlank(),
            },
            {
              header: "Transaction number",
              accessor: "tx",
              format: OrBlank(),
            },
            {
              header: "Reviewed",
              accessor: "reviewed",
              format: BooleanIndicator(),
            },
            {
              header: "Confirmed",
              accessor: "confirmed",
              format: (e, row) => {
                if (!row.reviewed) return "Not yet reviewed";
                return BooleanIndicator()(e);
              },
            },
            {
              header: "Error message",
              accessor: "message",
              columnClassName: "red",
              details: "present",
            },
          ]}
        />
      </Card>
      <style>{`.red {color: var(--error-color);}`}</style>
    </div>
  );
};

type Contribution = Tables["contribution"]["Row"];

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  const notFound = new Response("Not Found", {
    status: 404,
  });

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("id", params.contributionId)
    .eq("initiator_id", user.id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export default ViewContribution;
