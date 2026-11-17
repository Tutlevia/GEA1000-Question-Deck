import { explanationBlocks } from './explanations.js';

export function Explanation({ question }) {
  return (
    <div className="explanation" aria-label="Worked explanation">
      {explanationBlocks(question).map((block, index) => {
        if (block.type === 'equation') {
          return <div className="explanation-equation" key={index}>{block.text}</div>;
        }
        if (block.type === 'table') {
          return (
            <div className="question-table-wrap explanation-table-wrap" key={index}>
              <table className="question-table">
                <thead><tr>{block.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
                <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{cell}</td>)}</tr>)}</tbody>
              </table>
            </div>
          );
        }
        return <p key={index}>{block.text}</p>;
      })}
    </div>
  );
}
