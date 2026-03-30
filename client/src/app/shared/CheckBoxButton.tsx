import { Checkbox, FormControlLabel, FormGroup } from "@mui/material";
import { useEffect, useState } from "react";

type Props = {
  items: string[];
  checked: string[];
  onChange: (items: string[]) => void;
};

export default function CheckBoxButton({ items, checked, onChange }: Props) {
  const [checkedItem, setCheckedItem] = useState(checked);

  useEffect(() => {
    setCheckedItem(checked);
  }, [checked]);

  const handleToggle = (value: string) => {
    const updatedChecked = checkedItem?.includes(value)
      ? checkedItem.filter((p) => p !== value)
      : [...checkedItem, value];

    setCheckedItem(updatedChecked);
    onChange(updatedChecked);
  };

  return (
    <FormGroup>
      {items &&
        items.map((item) => (
          <FormControlLabel
            key={item}
            control={
              <Checkbox
                onClick={() => handleToggle(item)}
                color="secondary"
                sx={{ py: 0.7, fontSize: 40 }}
                checked={checkedItem.includes(item)}
              />
            }
            label={item}
          />
        ))}
    </FormGroup>
  );
}
