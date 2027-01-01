
import { NextResponse } from 'next/server';
import { executeQuery } from '../../../src/lib/db';

export async function GET() {
  try {
    const products = await executeQuery(`
      WITH movie_data AS (
        SELECT
          year AS yr,
          NULLIF(
            regexp_replace(domestic_opening, '[^0-9.]', '', 'g'),
            ''
          )::NUMERIC AS opening
        FROM topopening
      )

      SELECT
        yr,
        ROUND(AVG(opening)) AS avg_opening,
        MAX(opening) AS max_opening,
        MIN(opening) AS min_opening,

        (
          SELECT ROUND(AVG(opening))
          FROM movie_data
        ) AS overall_avg

      FROM movie_data
      WHERE opening IS NOT NULL
      GROUP BY yr
      ORDER BY yr;
    `);

    return NextResponse.json(products);

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: 'Error fetching products' },
      { status: 500 }
    );
  }
}
