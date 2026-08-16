// Builds a WHERE clause (LIKE filters) and ORDER BY clause from req.query,
// shared by every listing endpoint (users, stores) so filter/sort logic
// lives in exactly one place.

// filterableFields: array of column names allowed to be filtered on
// sortableFields: array of column names allowed to be sorted on
function buildListQuery(query, filterableFields, sortableFields, defaultSort) {
  const whereClauses = [];
  const params = [];

  filterableFields.forEach((field) => {
    if (query[field]) {
      whereClauses.push(`${field} LIKE ?`);
      params.push(`%${query[field]}%`);
    }
  });

  const where = whereClauses.length ? `WHERE ${whereClauses.join(' AND ')}` : '';

  let sortBy = query.sortBy && sortableFields.includes(query.sortBy)
    ? query.sortBy
    : defaultSort;
  const order = (query.order || 'asc').toLowerCase() === 'desc' ? 'DESC' : 'ASC';

  const orderBy = `ORDER BY ${sortBy} ${order}`;

  return { where, orderBy, params };
}

module.exports = { buildListQuery };
