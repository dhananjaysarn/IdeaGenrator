interface Props {
  value: string;
  onChange: (value: string) => void;
}

const interests = [
  "Technology",
  "Education",
  "Healthcare",
  "Finance",
  "Gaming",
  "E-Commerce",
];

export default function InterestPicker({
  value,
  onChange,
}: Props) {
  return (
    <div className="glass-card p-5">

      <label className="block mb-3">
        Industry Interest
      </label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full p-3 rounded-xl bg-slate-900"
      >

        <option value="">
          Select Industry
        </option>

        {interests.map((item) => (
          <option
            key={item}
            value={item}
          >
            {item}
          </option>
        ))}

      </select>

    </div>
  );
}