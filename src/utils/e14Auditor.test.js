import { detectFraud } from "./e14Auditor";

describe("E14 Auditor", () => {
  test("Detecta mesas con exceso de votos", () => {
    const tables = [
      {
        table_number: 1,
        registered_voters: 200,
      },
      {
        table_number: 2,
        registered_voters: 150,
      },
    ];

    const forms = [
      {
        table_id: 1,
        candidate_a_votes: 50,
        candidate_b_votes: 50,
        blank_votes: 10,
        null_votes: 10,
      },
      {
        table_id: 2,
        candidate_a_votes: 100,
        candidate_b_votes: 80,
        blank_votes: 20,
        null_votes: 10,
      },
    ];

    const result = detectFraud(
      forms,
      tables
    );

    expect(result.length).toBe(1);
    expect(result[0].table).toBe(2);
  });
});