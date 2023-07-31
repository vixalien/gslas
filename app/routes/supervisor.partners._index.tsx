import type { LoaderFunction } from "@remix-run/node";
import {
  Form,
  useLoaderData,
  useSearchParams,
  useNavigation,
} from "@remix-run/react";

import { supabaseClient } from "~/lib/supabase";

import Stack from "~/components/atoms/stack";
import Spacer from "~/components/atoms/spacer";
import Button from "~/components/molecules/button";
import Icons from "~/components/atoms/icons";

import Checkbox from "~/components/atoms/checkbox";
import Card from "~/components/organisms/card";
import Spinner from "~/components/atoms/spinner";
import type { Partner } from "~/components/templates/partner";
import { PartnerTable } from "~/components/templates/partner";

const Partners = () => {
  const data = useLoaderData<LoaderData>();
  const [searchParams] = useSearchParams();
  const navigation = useNavigation();
  const submitting = !!navigation.formData;

  return (
    <Stack column align="stretch" style={{ maxWidth: 1300 }}>
      <Stack
        justify="space-between"
        align="start"
        direction="column"
        wrap
      >
        <h1>
          {searchParams.has("show_deleted")
            ? "Deleted partner accounts"
            : "Partners"}
        </h1>
      </Stack>
      <Spacer />
      <PartnerTable partners={data.partners} />
      <Spacer />
      <details>
        <summary>
          <b>Show Advanced options</b>
        </summary>
        <Spacer />
        <Card>
          <Form method="get" action="/partner/partners">
            <Stack column gap={14}>
              <Checkbox
                name="show_deleted"
                defaultChecked={searchParams.has("show_deleted")}
                disabled={submitting}
              >
                Show deleted partner accounts
              </Checkbox>
              <Button
                prefix={submitting ? <Spinner /> : <Icons.Pass /> as any}
                size="small"
                disabled={submitting}
              >
                {submitting ? "Updating..." : "Update"}
              </Button>
            </Stack>
          </Form>
        </Card>
      </details>
    </Stack>
  );
};

interface LoaderData {
  partners: Partner[];
}

export const loader: LoaderFunction = async ({ request }) => {
  const { supabase } = supabaseClient(request);
  const terminated = new URL(request.url).searchParams.has("show_deleted");

  const { data, error } = await supabase
    .from("partner")
    .select(
      "*",
    )
    .eq("terminated", terminated);

  if (error) throw error;
  return {
    partners: data,
  };
};

export default Partners;
