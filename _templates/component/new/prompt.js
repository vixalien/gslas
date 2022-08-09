// see types of prompts:
// https://github.com/enquirer/enquirer/tree/master/examples
//
module.exports = [
  {
    type: "input",
    name: "name",
    message: `What's the name of the component?`,
  },
  {
    type: "select",
    name: "type",
    message: "Which group does the component belong to?",
    choices: ["atoms", "molecules", "organisms", "templates", "pages"],
  },
];
