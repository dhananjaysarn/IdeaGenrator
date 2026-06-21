interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SkillSelector({
  value,
  onChange,
}: Props) {
  return (
    <div className="glass-card p-5">
      <label className="block mb-3 text-slate-300">
        Skills
      </label>

      <input
        type="text"
        value={value}
        placeholder="React, Node, MongoDB"
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="w-full p-3 rounded-xl bg-slate-900 border border-slate-700"
      />
    </div>
  );
}