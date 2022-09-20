export const OrBlank = (blank_message = "(Blank)") => (data: any) => {
  return data || blank_message;
};
