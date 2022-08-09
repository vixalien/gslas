import Error from ".";

export default {
  Default: <Error />,

  "Custom Label": (
    <Error label="Validation Error">
      The email you provided is already in use
    </Error>
  ),

  "No Label": <Error label={false}>An error seems to have happened</Error>,

  "Multiline": (
    <Error>
      The email you provided is already in use. If you have created an account
      before with the given email, please reset the account instead. In case you
      cannot reset your password, please contact support.
    </Error>
  ),
};
