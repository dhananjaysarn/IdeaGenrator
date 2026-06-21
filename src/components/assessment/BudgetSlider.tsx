interface Props {
  value: number;
  onChange: (value: number) => void;
}

export default function BudgetSlider({
  value,
  onChange,
}: Props) {
  return (
    <div className="glass-card p-5">

      <label className="block mb-3">
        Budget: ₹{value}
      </label>

      <input
        type="range"
        min="1000"
        max="1000000"
        step="1000"
        value={value}
        onChange={(e) =>
          onChange(Number(e.target.value))
        }
        className="w-full"
      />

    </div>
  );
}