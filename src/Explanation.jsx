import { explanationBlocks } from './explanations.js';
import { ContentBlocks } from './ContentBlocks.jsx';

export function Explanation({ question }) {
  return (
    <div className="explanation" aria-label="Worked explanation">
      <ContentBlocks blocks={explanationBlocks(question)} />
    </div>
  );
}
