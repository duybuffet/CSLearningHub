import { Rating, type Grade } from '@/lib/interview/fsrs-scheduler-adapter';
import { useInterviewT, type InterviewStringKey } from '@/lib/interview-ui-strings';

const BUTTONS: { grade: Grade; label: InterviewStringKey }[] = [
  { grade: Rating.Again, label: 'rateAgain' },
  { grade: Rating.Hard, label: 'rateHard' },
  { grade: Rating.Good, label: 'rateGood' },
  { grade: Rating.Easy, label: 'rateEasy' },
];

// Again / Hard / Good / Easy, each with the interval it would schedule.
export function ReviewRatingButtons({ intervals, onRate }: { intervals: Record<Grade, string>; onRate: (g: Grade) => void }) {
  const { t } = useInterviewT();
  return (
    <div className="grid grid-cols-4 gap-2 font-sans">
      {BUTTONS.map(({ grade, label }) => (
        <button key={grade} type="button" onClick={() => onRate(grade)} className="btn flex-col gap-0.5 px-1 py-2.5 text-[14px]">
          <span>{t(label)}</span>
          <span className="text-[11px] text-text-muted">{intervals[grade]}</span>
        </button>
      ))}
    </div>
  );
}
