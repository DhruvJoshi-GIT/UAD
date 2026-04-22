type Props = {
  title: string;
  why: string;
  impact: string;
  difficulty: string;
  owner: string;
};

export default function ActionCard({ title, why, impact, difficulty, owner }: Props) {
  return (
    <div className="border border-rule rounded-md bg-white p-5 flex flex-col">
      <div className="font-medium">{title}</div>
      <p className="text-sm text-mute mt-2 flex-1">{why}</p>
      <dl className="grid grid-cols-3 gap-2 mt-4 text-xs">
        <div>
          <dt className="text-mute">Impact</dt>
          <dd>{impact}</dd>
        </div>
        <div>
          <dt className="text-mute">Difficulty</dt>
          <dd>{difficulty}</dd>
        </div>
        <div>
          <dt className="text-mute">Owner</dt>
          <dd>{owner}</dd>
        </div>
      </dl>
      <button className="mt-4 h-9 border border-ink text-sm font-medium hover:bg-ink hover:text-white transition-colors">
        Next step
      </button>
    </div>
  );
}
