export interface ProgressProps {
  value: number;
  max?: number;
  color?: string;
}

const Progress = ({ value, max, color }: ProgressProps) => {
  return <progress value={value} max={max} />;
};

export default Progress;
