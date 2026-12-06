// Words wrapped in *asterisks* are shown in the italic accent style
export default function StyledText({ text }) {
  return text.split(/\*(.+?)\*/g).map((part, index) => (index % 2 ? <em key={index}>{part}</em> : part));
}
