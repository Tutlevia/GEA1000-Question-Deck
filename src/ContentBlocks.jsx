export function ContentBlocks({ blocks, renderText = (text) => text }) {
  return blocks.map((block, index) => {
    if (block.type === 'equation') {
      return <div className="content-equation explanation-equation" key={index}>{renderText(block.text)}</div>;
    }
    if (block.type === 'figure') {
      return <figure className="question-figure" key={index}><img src={block.src} alt={block.alt} loading="lazy" /><figcaption>{block.caption}</figcaption></figure>;
    }
    if (block.type === 'table') {
      return (
        <div className="question-table-wrap" key={index}>
          <table className="question-table">
            <thead><tr>{block.headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead>
            <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => <td key={cellIndex}>{renderText(cell)}</td>)}</tr>)}</tbody>
          </table>
          {block.note && <p className="table-note">{block.note}</p>}
        </div>
      );
    }
    return <p key={index}>{renderText(block.text)}</p>;
  });
}
