import {
  ActionFunction,
  json,
  LoaderFunction,
  redirect,
} from "@remix-run/node";
import { Link, useLoaderData } from "@remix-run/react";
import { parseNumber } from "written";

import Button, { ButtonProps } from "~/components/molecules/button";
import Icons from "~/components/atoms/icons";
import {
  Contribution,
  contributionSchema,
} from "~/components/templates/contribution";

import { getAuthenticatedUser, supabase } from "~/lib/supabase";
import Spacer from "~/components/atoms/spacer";
import Form from "~/components/organisms/form";
import {
  getFormObject,
  normalizeErrors,
  useParsedActionData,
} from "~/lib/data";
import { z } from "zod";

interface ActionProps {
  text: string;
  icon?: React.ReactNode;
  to?: string;
  onClick?: () => void;
}

interface ModalProps {
  title: string;
  children?: React.ReactNode;
  onClose?: () => void;
  closeTo?: string;
  actions?: Record<string, ActionProps>;
}

const Modal = ({ title, closeTo, onClose, children }: ModalProps) => {
  return (
    <dialog open className="modal-wrapper">
      <div className="modal">
        <div className="modal-title">
          <h3>{title}</h3>
          {closeTo
            ? (
              <Button
                className="close"
                to={closeTo}
                size="small"
                color="warning"
                variant="inline"
              >
                <Icons.Cancel />
              </Button>
            )
            : onClose
            ? (
              <div className="close" onClick={onClose}>
                <Icons.Cancel />
              </div>
            )
            : null}
        </div>
        <Spacer />
        <div className="content">
          {children}
        </div>
      </div>
    </dialog>
  );
};

const ApproveContribution = () => {
  return (
    <Modal title="Approve this contribution" closeTo="./..">
      <Form
        method="post"
        schema={[
          {
            component: "button",
            type: "submit",
            name: "submit",
            children: "Approve",
            submitting: "Approving...",
          },
        ]}
      />
    </Modal>
  );
};

const notFound = new Response("Not Found", {
  status: 404,
});

export const loader: LoaderFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  if (!params.contributionId) {
    throw notFound;
  }

  const { data, error } = await supabase
    .from<Contribution>("contribution")
    .select("*")
    .eq("deleted", false)
    .eq("id", parseNumber(params.contributionId))
    .eq("group_id", user.group_id);

  if (error) throw error;
  if (data.length <= 0) throw notFound;

  return json(data[0]);
};

export const action: ActionFunction = async ({ request, params }) => {
  const user = await getAuthenticatedUser(request);

  if (!params.contributionId) throw notFound;

  try {
    const { data, error } = await supabase
      .from<Contribution>("contribution")
      .update({
        confirmed: true,
        confirmed_at: new Date().toISOString(),
        confirmed_by_id: user.id,
        message: "",
        needs_review: false,
        reviewed: true,
      })
      .eq("deleted", false)
      .eq("id", parseNumber(params.contributionId))
      .eq("group_id", user.group_id);

    if (error) throw error;
    return redirect(`/leader/contributions/${data[0].id!}/edit`);
  } catch (errors) {
    return json({
      errors: normalizeErrors<keyof Contribution>(errors),
    });
  }
};

export default ApproveContribution;
