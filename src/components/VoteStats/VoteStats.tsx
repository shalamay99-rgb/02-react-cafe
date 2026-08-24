import type { Votes } from "../../types/votes";
import css from "./VoteStats.module.css";

interface VoteStatsProps {
  votes: Votes;
  total: number;
  positiveRate: number;
}

export default function VoteStats({
  votes,
  total,
  positiveRate,
}: VoteStatsProps) {
  return (
    <div className={css.container}>
      <p className={css.stat}>Good: {votes.good}</p>
      <p className={css.stat}>Neutral: {votes.neutral}</p>
      <p className={css.stat}>Bad: {votes.bad}</p>
      <p className={css.stat}>Total: {total}</p>
      <p className={css.stat}>Positive: {positiveRate}%</p>
    </div>
  );
}
