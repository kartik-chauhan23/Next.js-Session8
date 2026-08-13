const { buildSchema, graphql } = require('graphql');

const schema = buildSchema(`
  type Album {
    id: ID!
    name: String!
    artist: String!
    year: Int!
  }

  type Query {
    latestAlbums(limit: Int = 5): [Album!]!
  }
`);

const albums = [
  { id: 'ALB-01', name: 'Afterglow', artist: 'Luna Vale', year: 2026 },
  { id: 'ALB-02', name: 'City Lights', artist: 'The Skylines', year: 2026 },
  { id: 'ALB-03', name: 'Parallel Hearts', artist: 'Nova Ray', year: 2025 },
  { id: 'ALB-04', name: 'Golden Hour', artist: 'Aria Stone', year: 2025 },
  { id: 'ALB-05', name: 'Electric Dreams', artist: 'Neon Echo', year: 2025 }
];

const root = {
  latestAlbums: ({ limit = 5 }) => albums.slice(0, limit)
};

async function fetchLatestAlbums() {
  const query = `
    query LatestAlbums($limit: Int!) {
      latestAlbums(limit: $limit) {
        id
        name
        artist
        year
      }
    }
  `;

  const result = await graphql({ schema, source: query, rootValue: root, variableValues: { limit: 5 } });

  if (result.errors) throw new Error(result.errors.map((error) => error.message).join(', '));
  return result.data.latestAlbums;
}

module.exports = { fetchLatestAlbums };
