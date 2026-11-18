"""Reproduce question figures from the supplied PDFs, without solutions."""
from pathlib import Path
import pdfplumber

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / 'public' / 'figures'
FIGURES = [
    ('chapter-2-10', 'Chapter 2 solutions.pdf', 5, 0),
    ('chapter-2-13', 'Chapter 2 solutions.pdf', 7, 0),
    ('chapter-3-06', 'Chapter 3 solutions.pdf', 4, 0),
    ('chapter-3-07', 'Chapter 3 solutions.pdf', 5, 0),
    ('chapter-3-10', 'Chapter 3 solutions.pdf', 6, 0),
    ('chapter-3-13', 'Chapter 3 solutions.pdf', 8, 0),
    ('chapter-3-14', 'Chapter 3 solutions.pdf', 9, 0),
    ('quiz-5-03-pressure', 'Quiz 5 solutions.pdf', 2, 0),
    ('quiz-5-03-reciprocal', 'Quiz 5 solutions.pdf', 2, 1),
    ('quiz-5-04-combined', 'Quiz 5 solutions.pdf', 4, 0),
    ('quiz-5-04-species', 'Quiz 5 solutions.pdf', 4, 1),
    ('quiz-5-05-table', 'Quiz 5 solutions.pdf', 6, 0),
    ('quiz-5-05-chart', 'Quiz 5 solutions.pdf', 6, 1),
    ('quiz-5-08', 'Quiz 5 solutions.pdf', 8, 0),
    ('quiz-6-04-gdp', 'Quiz 6 solutions.pdf', 3, 0),
    ('quiz-6-04-log-gdp', 'Quiz 6 solutions.pdf', 3, 1),
]


def main():
    OUTPUT.mkdir(exist_ok=True)
    for name, source, page_number, image_index in FIGURES:
        with pdfplumber.open(ROOT / source) as document:
            page = document.pages[page_number - 1]
            image = page.images[image_index]
            bounds = (image['x0'], image['top'], image['x1'], image['bottom'])
            page.crop(bounds).to_image(resolution=180).save(OUTPUT / f'{name}.png')
            print(f'{name}: {source}, page {page_number}, bounds {bounds}')


if __name__ == '__main__':
    main()
