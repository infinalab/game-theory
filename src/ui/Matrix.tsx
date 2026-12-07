import { bestResponses, pureNash, type Game } from '@/engine/matrix';
import { num, useT } from '@/app/i18n';
import { ui } from '@/content/common';
import { Who } from './basic';

export interface Marks {
  /** Columns for which the row player's best response is underlined. */
  rowBR?: number[];
  /** Rows for which the column player's best response is underlined. */
  colBR?: number[];
  nash?: boolean;
}

export function Matrix(props: {
  game: Game;
  rows: [string, string];
  cols: [string, string];
  rowName: string;
  colName: string;
  lit?: [number, number] | null;
  marks?: Marks;
  caption?: string;
  compact?: boolean;
  testId?: string;
}) {
  const t = useT();
  const { game: g, marks } = props;
  const br = bestResponses(g);
  const nash = marks?.nash ? pureNash(g) : [];
  return (
    <figure className={`matrix-fig${props.compact ? ' compact' : ''}`} data-testid={props.testId}>
      <table className="matrix">
        <caption>
          {props.caption ?? t(ui.illustrative)} · {t(ui.legend, { row: props.rowName, col: props.colName })}
        </caption>
        <thead>
          <tr>
            <td className="corner" />
            <th colSpan={2} scope="colgroup" className="axis axis-col">
              <Who p={1} label={props.colName} />
            </th>
          </tr>
          <tr>
            <th className="axis axis-row" scope="col">
              <Who p={0} label={props.rowName} />
            </th>
            {props.cols.map((c, j) => (
              <th key={j} scope="col" className="head head-col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1].map((i) => (
            <tr key={i}>
              <th scope="row" className="head head-row">
                {props.rows[i]}
              </th>
              {[0, 1].map((j) => {
                const lit = props.lit && props.lit[0] === i && props.lit[1] === j;
                const isNash = nash.some(([a, b]) => a === i && b === j);
                const rBR = marks?.rowBR?.includes(j) && br.row[j].includes(i);
                const cBR = marks?.colBR?.includes(i) && br.col[i].includes(j);
                return (
                  <td key={j} className={`cell${lit ? ' lit' : ''}${isNash ? ' nash' : ''}`} data-cell={`${i}${j}`} data-lit={lit ? 'true' : undefined} data-nash={isNash ? 'true' : undefined}>
                    <span className={`pay pay-0${rBR ? ' br' : ''}`}>
                      <span className="sr-only">{props.rowName} </span>
                      {num(g.A[i][j])}
                      {rBR && <span className="sr-only"> ({t(ui.bestResponse)})</span>}
                    </span>
                    <span className="pay-sep" aria-hidden="true">
                      ,
                    </span>
                    <span className={`pay pay-1${cBR ? ' br' : ''}`}>
                      <span className="sr-only"> {props.colName} </span>
                      {num(g.B[i][j])}
                      {cBR && <span className="sr-only"> ({t(ui.bestResponse)})</span>}
                    </span>
                    {isNash && (
                      <span className="nash-tag" title={t(ui.nash)}>
                        {t(ui.nashShort)}
                        <span className="sr-only"> — {t(ui.nash)}</span>
                      </span>
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {(marks?.rowBR?.length || marks?.colBR?.length) ? <figcaption className="matrix-key">{t(ui.underlineKey)}</figcaption> : null}
    </figure>
  );
}
