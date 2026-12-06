export const linkValidator = {
  validator: (value) => !value || /^(#[\w-]+|https?:\/\/\S+|mailto:\S+|tel:\S+)$/i.test(value),
  message: 'Use a section like #membership or a full link starting with http:// or https://',
};
