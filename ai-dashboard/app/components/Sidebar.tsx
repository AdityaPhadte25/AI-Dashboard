interface Props {
  history: string[];
  open: boolean;
  setOpen: (val: boolean) => void;
}

export default function Sidebar({ history, open, setOpen }: Props) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-20 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <div
        className={`
        fixed md:static z-30
        w-64 bg-white border-r p-4
        h-full
        transform transition-transform
        ${open ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
        `}
      >
        <h2 className="text-xl font-bold mb-4 text-black">History</h2>

        <ul className="space-y-2 overflow-y-auto">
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
    </>
  );
}