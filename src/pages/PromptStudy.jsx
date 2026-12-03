import { Link, useNavigate } from 'react-router-dom';
import { categoryName } from '../game/content/index.js';
import { PROMPT_STUDY } from '../game/content/daily-content/prompt-study.js';
import { prettyDate, todayKey } from '../game/daily.js';
import CardPicture from '../dive/CardPicture.jsx';
import PageShell from './PageShell.jsx';

export default function PromptStudy({ date }) {
  const navigate = useNavigate();
  const today = todayKey();
  const dates = Object.keys(PROMPT_STUDY).filter((day) => day <= today).sort().reverse();
  const selected = dates.includes(date) ? date : dates[0];
  const lesson = PROMPT_STUDY[selected];

  return (
    <PageShell v={3} title="Study for Krillion" intro="Try each clue from memory, then reveal the sentence to see why the answer fits.">
      <div><Link className="btn btn-ghost" to="/archive">Back to Archive</Link></div>
      {lesson ? (
        <section className="panel archive-review" aria-labelledby="study-topic">
          <div className="archive-study-picker">
            <label htmlFor="study-date">Lesson date</label>
            <select id="study-date" value={selected} onChange={(event) => navigate(`/archive?study=${event.target.value}`)}>
              {dates.map((day) => <option key={day} value={day}>{prettyDate(day)}</option>)}
            </select>
          </div>
          <header className="archive-review-head">
            <h2 id="study-topic">{lesson.title}</h2>
            <span>{categoryName(lesson.category)}</span>
          </header>
          <ol key={selected} className="archive-questions">
            {lesson.cards.map(({ question, answer, sentence }, index) => {
              const [before, after] = sentence.split(answer);
              return (
                <li key={question}>
                  <details>
                    <summary className="archive-question">{question}</summary>
                    <p className="archive-explanation">{before}<strong>{answer}</strong>{after}</p>
                    <CardPicture fact={{ id: `study.${selected}.${index + 1}`, cat: lesson.category, topic: lesson.title, q: question }} />
                  </details>
                </li>
              );
            })}
          </ol>
        </section>
      ) : <p className="muted">No study lessons are available yet.</p>}
    </PageShell>
  );
}
