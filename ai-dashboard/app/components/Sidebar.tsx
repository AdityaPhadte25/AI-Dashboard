interface Props {
  history: string[];
}

export default function Sidebar({ history }: Props) {
  return (
    <div className="w-64 bg-white border-r p-4">
      <h2 className="text-xl font-bold mb-4 text-black">History</h2>
      <ul className="space-y-2">
        {history.map((item, index) => (
          <li
            key={index}
            className="text-sm bg-gray-100 p-2 rounded text-black"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}