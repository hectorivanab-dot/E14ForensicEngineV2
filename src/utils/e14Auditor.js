export const detectFraud = (forms, tables) => {
  const frauds = [];

  forms.forEach((form) => {
    const table = tables.find(
      (t) => t.table_number === form.table_id
    );

    if (!table) return;

    const totalVotes =
      form.candidate_a_votes +
      form.candidate_b_votes +
      form.blank_votes +
      form.null_votes;

    if (totalVotes > table.registered_voters) {
      frauds.push({
        table: table.table_number,
        totalVotes,
        registered: table.registered_voters,
        excess: totalVotes - table.registered_voters,
      });
    }
  });

  return frauds;
};