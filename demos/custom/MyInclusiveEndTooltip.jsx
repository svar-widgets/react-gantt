import { addDays, format } from 'date-fns';
import './MyInclusiveEndTooltip.css';

const mask = 'dd-MM-yyyy';

function Row({ label, value }) {
  return (
    <div className="wx-row wx-aad9F2Sy">
      <span className="wx-label wx-aad9F2Sy">{label}:</span>
      <span className="wx-value wx-aad9F2Sy">{value}</span>
    </div>
  );
}

function MyInclusiveEndTooltip(props) {
  const { api, data } = props;

  // custom content gets stored dates: a task's end and a milestone's start
  // are the 00:00 after the last working day, convert them here
  const shownEnd = (date, task) =>
    api.getState().inclusiveEnd
      ? (api.getTaskCalendar(task)?.getPreviousWorkingDay(date) ??
        addDays(date, -1))
      : date;

  if (data?.text) {
    return (
      <div className="data wx-aad9F2Sy">
        <div className="wx-row wx-aad9F2Sy">{data.text}</div>
      </div>
    );
  }

  if (data?.task) {
    const task = data.task;
    return (
      <div className="data wx-aad9F2Sy">
        <Row label="Name" value={task.text} />
        {task.start ? (
          <Row
            label="Start date"
            value={format(
              task.type === 'milestone' ? shownEnd(task.start, task) : task.start,
              mask,
            )}
          />
        ) : null}
        {task.end ? (
          <Row
            label="End date"
            value={format(shownEnd(task.end, task), mask)}
          />
        ) : null}
      </div>
    );
  }

  return null;
}

export default MyInclusiveEndTooltip;
