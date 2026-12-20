import { useTextScramble } from '../hooks/useTextScramble';

export default function ScrambleHeading({ text, className = '' }) {
  const { ref, display } = useTextScramble(text);
  return (
    <h2 ref={ref} className={className}>
      {display}
    </h2>
  );
}
